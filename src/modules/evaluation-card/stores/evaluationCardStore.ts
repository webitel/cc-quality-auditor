import type { EngineQuestionAnswer } from '@webitel/api-services/gen/models';
import { defineStore } from 'pinia';
import { ref } from 'vue';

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
		const isLoading = ref(false);
		const scorecard = ref<EvaluationCardScorecard | null>(null);
		const answers = ref<EngineQuestionAnswer[]>([]);
		const comment = ref('');

		const refreshInteraction = async (key: InteractionKey) => {
			interaction.value = await InteractionsAPIRepository.getInteraction(key);
		};

		const loadInteraction = async (key: InteractionKey) => {
			isLoading.value = true;
			scorecard.value = null;
			answers.value = [];
			comment.value = '';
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
			answers.value = [];
			comment.value = '';
			await refreshInteraction(interaction.value);
		};

		return {
			interaction,
			isLoading,
			scorecard,
			answers,
			comment,
			loadInteraction,
			refreshInteraction,
			saveEvaluation,
		};
	},
);
