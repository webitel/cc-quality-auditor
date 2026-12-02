import type { EngineQuestionAnswer } from '@webitel/api-services/gen/models';
import { defineStore } from 'pinia';
import { computed, ref } from 'vue';

import InteractionsAPIRepository from '../../interactions/api/InteractionsAPIRepository';
import type {
	InteractionKey,
	InteractionResponseItem,
} from '../../interactions/types/interaction';
import type { EvaluationCardEvaluation } from '../types/evaluationCardEvaluation';
import type { EvaluationCardScorecard } from '../types/evaluationCardScorecard';

export const useEvaluationCardStore = defineStore(
	'audit/evaluation-card',
	() => {
		const interaction = ref<InteractionResponseItem | null>(null);
		const queueParams = ref<string>();
		const evaluation = ref<EvaluationCardEvaluation | null>(null);
		const isLoading = ref(false);
		const scorecard = ref<EvaluationCardScorecard | null>(null);
		const answers = ref<EngineQuestionAnswer[]>([]);
		const comment = ref('');
		const isEditing = ref(false);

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

		const loadEvaluation = async () => {
			evaluation.value = null;
			evaluation.value = await InteractionsAPIRepository.getEvaluation(
				interaction.value.evaluation.id,
			);
		};

		const loadInteraction = async (key: InteractionKey, params?: string) => {
			isLoading.value = true;
			queueParams.value = params;
			scorecard.value = null;
			isEditing.value = false;
			clearAnswers();
			try {
				await refreshInteraction(key);
			} finally {
				isLoading.value = false;
			}
		};

		const startEditingEvaluation = () => {
			const { questions, criteriaGroups } = evaluation.value;
			scorecard.value = {
				questions,
				criteriaGroups,
			};
			answers.value = evaluation.value.answers;
			comment.value = evaluation.value.comment;
			isEditing.value = true;
		};

		const resetEditing = () => {
			isEditing.value = false;
			scorecard.value = null;
			clearAnswers();
		};

		const updateEvaluation = async () => {
			await InteractionsAPIRepository.updateEvaluation({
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
