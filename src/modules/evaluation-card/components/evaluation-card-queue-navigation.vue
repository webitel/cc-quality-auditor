<template>
  <div class="evaluation-card-queue-navigation">
    <wt-icon-btn
      :disabled="!interaction.queue.prev"
      icon="arrow-left"
      @click="openQueueInteraction(interaction.queue.prev)"
    />
    <span class="typo-body-2">
      {{ position }}
    </span>
    <wt-icon-btn
      :disabled="!interaction.queue.next"
      icon="arrow-right"
      @click="openQueueInteraction(interaction.queue.next)"
    />
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

import { useEvaluationQueueNavigation } from '../composables/useEvaluationQueueNavigation';
import { useEvaluationCardStore } from '../stores/evaluationCardStore';

const { t } = useI18n();

const { interaction } = storeToRefs(useEvaluationCardStore());
const { openQueueInteraction } = useEvaluationQueueNavigation();

const position = computed(() =>
	t('evaluationCard.queue.position', {
		n: interaction.value.queue.position,
		m: interaction.value.queue.total,
	}),
);
</script>

<style scoped>
.evaluation-card-queue-navigation {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
}
</style>
