import type { WebitelAuditV1Scorecard } from '@webitel/api-services/gen/models';
import { defineStore } from 'pinia';
import { ref } from 'vue';

import InteractionsAPIRepository from '../../interactions/api/InteractionsAPIRepository';
import type {
	InteractionKey,
	InteractionResponseItem,
} from '../../interactions/types/interaction';
import type { EvaluationCardAnswer } from '../types/evaluationCardAnswer';

export const useEvaluationCardStore = defineStore(
	'audit/evaluation-card',
	() => {
		const interaction = ref<InteractionResponseItem | null>(null);
		const isLoading = ref(false);
		const scorecard = ref<WebitelAuditV1Scorecard | null>(null);
		const answers = ref<Record<string, EvaluationCardAnswer>>({});

		const refreshInteraction = async (key: InteractionKey) => {
			interaction.value = await InteractionsAPIRepository.getInteraction(key);
		};

		const loadInteraction = async (key: InteractionKey) => {
			isLoading.value = true;
			scorecard.value = null;
			answers.value = {};
			try {
				await refreshInteraction(key);
			} finally {
				isLoading.value = false;
			}
		};

		return {
			interaction,
			isLoading,
			scorecard,
			answers,
			loadInteraction,
			refreshInteraction,
		};
	},
);
