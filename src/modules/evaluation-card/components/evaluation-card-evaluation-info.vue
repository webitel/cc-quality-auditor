<template>
  <ul class="evaluation-card-evaluation-info">
    <li
      v-for="row of rows"
      :key="row.title"
      class="evaluation-card-evaluation-info__row typo-body-1"
    >
      <span>{{ row.title }}</span>
      <span>{{ row.value }}</span>
    </li>
    <li
      class="evaluation-card-evaluation-info__row evaluation-card-evaluation-info__row--comment typo-body-1"
    >
      <span>{{ t('reusable.comment') }}</span>
      <p>{{ evaluation.comment }}</p>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { FormatDateMode } from '@webitel/ui-sdk/enums';
import { formatDate } from '@webitel/ui-sdk/utils';
import { storeToRefs } from 'pinia';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

import { useEvaluationCardStore } from '../stores/evaluationCardStore';

const { t } = useI18n();

const { evaluation } = storeToRefs(useEvaluationCardStore());

const rows = computed(() => [
	{
		title: t('objects.agent.agent', 1),
		value: evaluation.value.ratedUser?.name,
	},
	{
		title: t('objects.ratedBy'),
		value: evaluation.value.createdBy?.name,
	},
	{
		title: t('evaluationCard.date'),
		value: formatDate(evaluation.value.createdAt, FormatDateMode.DATE),
	},
	{
		title: t('scorecards.scorecards', 1),
		value: evaluation.value.scorecard?.name,
	},
]);
</script>

<style scoped>
.evaluation-card-evaluation-info__row {
  display: flex;
  justify-content: space-between;
  gap: var(--spacing-sm);
  padding: var(--spacing-xs) 0;
  border-bottom: var(--divider-border) var(--divider-border-color);
}

.evaluation-card-evaluation-info__row--comment {
  flex-direction: column;
  white-space: pre-line;
}
</style>
