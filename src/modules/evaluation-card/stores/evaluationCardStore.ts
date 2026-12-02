import type { EngineQuestionAnswer } from '@webitel/api-services/gen/models';
import { defineStore } from 'pinia';
import { computed, ref } from 'vue';

import InteractionsAPIRepository from '../../interactions/api/InteractionsAPIRepository';
import type {
	InteractionKey,
	InteractionResponseItem,
} from '../../interactions/types/interaction';
import type { EvaluationCardScorecard } from '../types/evaluationCardScorecard';

export const useEvaluationCardStore = defineStore(
	'audit/evaluation-card',
	() => {
		const interaction = ref<InteractionResponseItem | null>(null);
		const queueParams = ref<string>();
		const isLoading = ref(false);
		const scorecard = ref<EvaluationCardScorecard | null>(null);
		const answers = ref<EngineQuestionAnswer[]>([]);
		const comment = ref('');

		const hasAnswers = computed(() =>
			answers.value.some((answer) => answer?.score != null),
		);

		const clearAnswers = () => {
			answers.value = [];
			comment.value = '';
		};

		const refreshInteraction = async (key: InteractionKey) => {
			interaction.value = await InteractionsAPIRepository.getInteraction(
				key,
				queueParams.value,
			);
		};

		const loadInteraction = async (key: InteractionKey, params?: string) => {
			isLoading.value = true;
			queueParams.value = params;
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
			clearAnswers,
			loadInteraction,
			refreshInteraction,
			saveEvaluation,
		};
	},
);
