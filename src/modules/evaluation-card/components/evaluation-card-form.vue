<template>
  <section class="evaluation-card-form">
    <wt-single-select
      :model-value="nextScorecard ?? scorecard"
      :label="t('scorecards.scorecards', 1)"
      :search-method="loadScorecards"
      :disabled="isScorecardLocked"
      :show-clear="false"
      @update:model-value="changeScorecard"
    />
    <wt-empty
      v-if="!scorecard"
      :image="darkMode ? EvaluationUnavailableDark : EvaluationUnavailableLight"
      :text="t('evaluationCard.selectScorecard')"
    />
    <evaluation-card-answers v-else />
    <evaluation-card-change-scorecard-popup
      v-if="nextScorecard"
      @change="setScorecard(nextScorecard)"
      @close="nextScorecard = null"
    />
  </section>
</template>

<script setup lang="ts">
import { ScorecardsAPI } from '@webitel/api-services/api';
import type { WebitelAuditV1Scorecard } from '@webitel/api-services/gen/models';
import { storeToRefs } from 'pinia';
import { computed, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import { useAppearanceStore } from '../../appearance/stores/appearanceStore';
import EvaluationUnavailableDark from '../assets/evaluation-unavailable-dark.svg';
import EvaluationUnavailableLight from '../assets/evaluation-unavailable-light.svg';
import { useEvaluationCardStore } from '../stores/evaluationCardStore';
import EvaluationCardAnswers from './evaluation-card-answers.vue';
import EvaluationCardChangeScorecardPopup from './evaluation-card-change-scorecard-popup.vue';

const { t } = useI18n();

const evaluationCardStore = useEvaluationCardStore();
const { interaction, scorecard, hasAnswers } = storeToRefs(evaluationCardStore);
const { clearAnswers } = evaluationCardStore;
const { darkMode } = storeToRefs(useAppearanceStore());

const isScorecardLocked = computed(
	() => interaction.value?.evaluation?.allowChangeScorecard === false,
);

const loadScorecards = (
	params: Parameters<typeof ScorecardsAPI.getLookup>[0],
) =>
	ScorecardsAPI.getLookup({
		...params,
		enabled: true,
		types: [
			interaction.value?.type,
		],
		userId: interaction.value?.agent?.id,
	});

const loadScorecard = async (id: string) => {
	scorecard.value = await ScorecardsAPI.get({
		itemId: id,
	});
};

const selectInitialScorecard = async () => {
	if (interaction.value?.evaluation?.scorecard) {
		await loadScorecard(interaction.value.evaluation.scorecard.id);
	} else {
		const { items } = await loadScorecards({
			size: 2,
		});
		if (items.length === 1) {
			await loadScorecard(items[0].id);
		}
	}
};

const nextScorecard = ref<WebitelAuditV1Scorecard | null>(null);

const setScorecard = async ({ id }: WebitelAuditV1Scorecard) => {
	await loadScorecard(id);
	clearAnswers();
	nextScorecard.value = null;
};

const changeScorecard = (value: WebitelAuditV1Scorecard) => {
	if (hasAnswers.value) {
		nextScorecard.value = value;
	} else {
		setScorecard(value);
	}
};

onMounted(selectInitialScorecard);
</script>

<style scoped>
.evaluation-card-form {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--spacing-sm);
  min-height: 0;
}
</style>
