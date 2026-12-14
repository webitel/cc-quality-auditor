<template>
  <section class="evaluation-card-form">
    <wt-single-select
      v-model:model-value="scorecard"
      :label="t('scorecards.scorecards', 1)"
      :search-method="loadScorecards"
      :disabled="isScorecardLocked"
      :show-clear="false"
    />
    <wt-empty
      v-if="!scorecard"
      :image="darkMode ? EvaluationUnavailableDark : EvaluationUnavailableLight"
      :text="t('evaluationCard.selectScorecard')"
    />
  </section>
</template>

<script setup lang="ts">
import { ScorecardsAPI } from '@webitel/api-services/api';
import { storeToRefs } from 'pinia';
import { computed, onMounted } from 'vue';
import { useI18n } from 'vue-i18n';

import { useAppearanceStore } from '../../appearance/stores/appearanceStore';
import EvaluationUnavailableDark from '../assets/evaluation-unavailable-dark.svg';
import EvaluationUnavailableLight from '../assets/evaluation-unavailable-light.svg';
import { useEvaluationCardStore } from '../stores/evaluationCardStore';

const { t } = useI18n();

const { interaction, scorecard } = storeToRefs(useEvaluationCardStore());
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

const selectInitialScorecard = async () => {
	scorecard.value = interaction.value?.evaluation?.scorecard ?? null;
	if (!scorecard.value) {
		const { items } = await loadScorecards({
			size: 2,
		});
		if (items.length === 1) {
			scorecard.value = items[0];
		}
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
}
</style>
