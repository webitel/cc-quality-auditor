<template>
  <ul class="evaluation-card-evaluation-summary">
    <li
      v-for="widget of widgets"
      :key="widget.label"
      class="evaluation-card-evaluation-summary__widget"
    >
      <span class="evaluation-card-evaluation-summary__icon">
        <wt-icon
          :icon="widget.icon"
          :color="widget.color"
          size="sm"
        />
      </span>
      <div>
        <p class="typo-body-1-bold">
          {{ widget.value }}
        </p>
        <p class="typo-body-2">
          {{ widget.label }}
        </p>
      </div>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { IconColor } from '@webitel/ui-sdk/enums';
import { storeToRefs } from 'pinia';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

import { useEvaluationCardStore } from '../stores/evaluationCardStore';

const { t } = useI18n();

const { evaluation } = storeToRefs(useEvaluationCardStore());

const widgets = computed(() => {
	const { items, scoreRequired, scoreOptional, selectYesCount, criticalCount } =
		evaluation.value;
	const criticalTotal = items
		.flatMap(({ criterion, group }) => group?.criteria ?? criterion)
		.filter(({ yes }) => yes?.critical).length;

	return [
		{
			icon: 'star--filled',
			color: IconColor.SUCCESS,
			value: scoreRequired,
			label: t('evaluationCard.result.mandatory'),
		},
		{
			icon: 'star--filled',
			color: IconColor.WARNING,
			value: scoreOptional,
			label: t('evaluationCard.result.optional'),
		},
		{
			icon: 'chat-message-status-sent',
			color: IconColor.SUCCESS,
			value: selectYesCount,
			label: t('evaluationCard.result.selectYes'),
		},
		{
			icon: 'violation--filled',
			color: IconColor.ERROR,
			value: `${criticalCount}/${criticalTotal}`,
			label: t('evaluationCard.result.criticalViolations'),
			hidden: !criticalTotal,
		},
	].filter(({ hidden }) => !hidden);
});
</script>

<style scoped>
.evaluation-card-evaluation-summary {
  display: flex;
  gap: var(--spacing-xs);
}

.evaluation-card-evaluation-summary__widget {
  display: flex;
  flex: 1;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-xs);
  border: var(--divider-border) var(--divider-border-color);
  border-radius: var(--wt-content-wrapper-border-radius);
  background: var(--wt-content-wrapper-background-color);
}

.evaluation-card-evaluation-summary__icon {
  display: flex;
  padding: var(--spacing-xs);
  border-radius: var(--wt-content-wrapper-border-radius);
  background: var(--secondary-color);
}
</style>
