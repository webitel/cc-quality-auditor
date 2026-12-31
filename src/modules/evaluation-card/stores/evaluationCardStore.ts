import { InteractionStatus } from '@webitel/api-services/enums';
import type { WebitelAuditV1Scorecard } from '@webitel/api-services/gen/models';
import { defineStore, storeToRefs } from 'pinia';
import { computed, ref } from 'vue';

import InteractionsAPIRepository from '../../interactions/api/InteractionsAPIRepository';
import type {
	InteractionKey,
	InteractionResponseItem,
} from '../../interactions/types/interaction';
import { useUserinfoStore } from '../../userinfo/userInfoStore';
import { requiresComment } from '../scripts/requiresComment';
import type { EvaluationCardAnswer } from '../types/evaluationCardAnswer';

type EvaluationCardQueue = {
	position: number;
	hasNext: boolean;
};

export const useEvaluationCardStore = defineStore(
	'audit/evaluation-card',
	() => {
		const userinfoStore = useUserinfoStore();
		const { userId } = storeToRefs(userinfoStore);

		const interaction = ref<InteractionResponseItem | null>(null);
		const isLoading = ref(false);
		const scorecard = ref<WebitelAuditV1Scorecard | null>(null);
		const answers = ref<Record<string, EvaluationCardAnswer>>({});
		const comment = ref('');
		const queue = ref<EvaluationCardQueue | null>(null);

		const hasAnswers = computed(() => Object.keys(answers.value).length > 0);

		const isValid = computed(() =>
			scorecard.value?.items
				.flatMap(({ criterion, group }) => group?.criteria ?? criterion)
				.every((criterion) => {
					const answer = answers.value[criterion.id];
					if (!answer) return !(criterion.score ?? criterion.choice)?.required;
					return !requiresComment(criterion, answer) || !!answer.comment;
				}),
		);

		const clearAnswers = () => {
			answers.value = {};
			comment.value = '';
		};

		const refreshInteraction = async (key: InteractionKey) => {
			interaction.value = await InteractionsAPIRepository.getInteraction(key);
		};

		const loadInteraction = async (key: InteractionKey) => {
			isLoading.value = true;
			scorecard.value = null;
			clearAnswers();
			try {
				await refreshInteraction(key);
			} finally {
				isLoading.value = false;
			}
		};

		const saveEvaluation = async () => {
			const { type, id } = interaction.value;
			await InteractionsAPIRepository.saveEvaluation({
				interaction: {
					type,
					id,
				},
				scorecardId: scorecard.value.id,
				answers: answers.value,
				comment: comment.value,
			});
			clearAnswers();
			await refreshInteraction(interaction.value);
		};

		const getQueuePage = (page: number) =>
			InteractionsAPIRepository.getList({
				interactionStatus: [
					InteractionStatus.Pending,
				],
				user: [
					userId.value,
				],
				page,
				size: 1,
			});

		const loadQueue = async (position?: number) => {
			queue.value = position
				? {
						position,
						hasNext: (await getQueuePage(position)).next,
					}
				: null;
		};

		return {
			interaction,
			isLoading,
			queue,
			getQueuePage,
			loadQueue,
			scorecard,
			answers,
			comment,
			hasAnswers,
			isValid,
			clearAnswers,
			loadInteraction,
			refreshInteraction,
			saveEvaluation,
		};
	},
);
