import { InteractionStatus } from '@webitel/api-services/enums';
import { defineStore } from 'pinia';
import { computed, ref } from 'vue';

import InteractionsAPIRepository from '../../interactions/api/InteractionsAPIRepository';
import type {
	InteractionKey,
	InteractionQueue,
	InteractionResponseItem,
} from '../../interactions/types/interaction';
import { useUserinfoStore } from '../../userinfo/userInfoStore';
import type { EvaluationCardAnswer } from '../types/evaluationCardAnswer';
import type { EvaluationCardEvaluation } from '../types/evaluationCardEvaluation';
import type { EvaluationCardScorecard } from '../types/evaluationCardScorecard';

export const useEvaluationCardStore = defineStore(
	'audit/evaluation-card',
	() => {
		const interaction = ref<InteractionResponseItem | null>(null);
		const evaluation = ref<EvaluationCardEvaluation | null>(null);
		const isLoading = ref(false);
		const scorecard = ref<EvaluationCardScorecard | null>(null);
		const answers = ref<Record<string, EvaluationCardAnswer>>({});
		const comment = ref('');
		const queue = ref<InteractionQueue | null>(null);
		const isEditing = ref(false);

		const hasAnswers = computed(() => Object.keys(answers.value).length > 0);

		const clearAnswers = () => {
			answers.value = {};
			comment.value = '';
		};

		const refreshInteraction = async (key: InteractionKey) => {
			interaction.value = await InteractionsAPIRepository.getInteraction(key);
		};

		const loadInteraction = async (key: InteractionKey) => {
			isLoading.value = true;
			evaluation.value = null;
			scorecard.value = null;
			isEditing.value = false;
			clearAnswers();
			try {
				await refreshInteraction(key);
			} finally {
				isLoading.value = false;
			}
		};

		const loadEvaluation = async () => {
			evaluation.value = null;
			evaluation.value = await InteractionsAPIRepository.getEvaluation(
				interaction.value.evaluation.id,
			);
		};

		const startEditingEvaluation = () => {
			scorecard.value = {
				...evaluation.value.scorecard,
				items: evaluation.value.items,
			};
			answers.value = Object.fromEntries(
				evaluation.value.answers.map(({ criterionId, ...answer }) => [
					criterionId,
					answer,
				]),
			);
			comment.value = evaluation.value.comment;
			isEditing.value = true;
		};

		const resetEditing = () => {
			isEditing.value = false;
			scorecard.value = null;
			clearAnswers();
		};

		const updateEvaluation = async () => {
			evaluation.value = await InteractionsAPIRepository.updateEvaluation({
				id: evaluation.value.id,
				answers: answers.value,
				comment: comment.value,
			});
			resetEditing();
		};

		const saveEvaluation = async () => {
			if (isEditing.value) return updateEvaluation();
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
					useUserinfoStore().userId,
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

		const deleteEvaluation = () =>
			InteractionsAPIRepository.deleteEvaluations({
				ids: [
					evaluation.value.id,
				],
			});

		return {
			interaction,
			evaluation,
			isLoading,
			queue,
			getQueuePage,
			loadQueue,
			scorecard,
			answers,
			comment,
			isEditing,
			hasAnswers,
			clearAnswers,
			startEditingEvaluation,
			resetEditing,
			loadInteraction,
			loadEvaluation,
			refreshInteraction,
			saveEvaluation,
			deleteEvaluation,
		};
	},
);
