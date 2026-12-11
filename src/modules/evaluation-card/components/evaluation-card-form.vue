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
    <evaluation-card-criteria
      v-else
      :items="scorecard.items"
    />
    <evaluation-card-change-scorecard-popup
      v-if="nextScorecard"
      @change="setScorecard(nextScorecard)"
      @close="nextScorecard = null"
    />
  </section>
</template>

<script setup lang="ts">
import { ScorecardsAPI } from '@webitel/api-services/api';
import { storeToRefs } from 'pinia';
import { computed, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import { useAppearanceStore } from '../../appearance/stores/appearanceStore';
import EvaluationUnavailableDark from '../assets/evaluation-unavailable-dark.svg';
import EvaluationUnavailableLight from '../assets/evaluation-unavailable-light.svg';
import { useEvaluationCardStore } from '../stores/evaluationCardStore';
import type { EvaluationCardScorecard } from '../types/evaluationCardScorecard';
import EvaluationCardChangeScorecardPopup from './evaluation-card-change-scorecard-popup.vue';
import EvaluationCardCriteria from './evaluation-card-criteria.vue';

const { t } = useI18n();

const evaluationCardStore = useEvaluationCardStore();
const { interaction, scorecard, answers } = storeToRefs(evaluationCardStore);
const { darkMode } = storeToRefs(useAppearanceStore());

const isScorecardLocked = computed(
	() => interaction.value?.evaluation?.allowChangeScorecard === false,
);

const loadScorecards = (
	params: Parameters<typeof ScorecardsAPI.getLookup>[0],
) =>
	ScorecardsAPI.getLookup({
		...params,
		fields: [
			'id',
			'name',
			'items',
		],
		enabled: true,
		types: [
			interaction.value?.type,
		],
		userId: interaction.value?.agent?.id,
	});

const selectInitialScorecard = async () => {
	if (interaction.value?.evaluation?.scorecard) {
		scorecard.value = await ScorecardsAPI.get({
			itemId: interaction.value.evaluation.scorecard.id,
		});
	} else {
		const { items } = await loadScorecards({
			size: 2,
		});
		if (items.length === 1) {
			scorecard.value = items[0];
		}
	}
};

const nextScorecard = ref<EvaluationCardScorecard | null>(null);

const setScorecard = (value: EvaluationCardScorecard) => {
	scorecard.value = value;
	answers.value = {};
	nextScorecard.value = null;
};

const changeScorecard = (value: EvaluationCardScorecard) => {
	if (Object.keys(answers.value).length) {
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
}
</style>
