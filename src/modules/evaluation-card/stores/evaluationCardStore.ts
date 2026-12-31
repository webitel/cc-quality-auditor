import type { WebitelAuditV1Scorecard } from '@webitel/api-services/gen/models';
import { defineStore } from 'pinia';
import { computed, ref } from 'vue';

import InteractionsAPIRepository from '../../interactions/api/InteractionsAPIRepository';
import type {
	InteractionKey,
	InteractionResponseItem,
} from '../../interactions/types/interaction';
import { requiresComment } from '../scripts/requiresComment';
import type { EvaluationCardAnswer } from '../types/evaluationCardAnswer';

export const useEvaluationCardStore = defineStore(
	'audit/evaluation-card',
	() => {
		const interaction = ref<InteractionResponseItem | null>(null);
		const isLoading = ref(false);
		const scorecard = ref<WebitelAuditV1Scorecard | null>(null);
		const answers = ref<Record<string, EvaluationCardAnswer>>({});
		const comment = ref('');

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

		return {
			interaction,
			isLoading,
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
