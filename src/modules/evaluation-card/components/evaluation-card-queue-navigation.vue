<template>
  <div class="evaluation-card-queue-navigation">
    <wt-icon-btn
      :disabled="queue.position === 1"
      icon="arrow-left"
      @click="openQueueInteraction(queue.position - 1)"
    />
    <span class="typo-body-2">
      {{ position }}
    </span>
    <wt-icon-btn
      :disabled="!queue.hasNext"
      icon="arrow-right"
      @click="openQueueInteraction(nextPosition)"
    />
  </div>
</template>

<script setup lang="ts">
import { InteractionStatus } from '@webitel/api-services/enums';
import { storeToRefs } from 'pinia';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

import { useEvaluationQueueNavigation } from '../composables/useEvaluationQueueNavigation';
import { useEvaluationCardStore } from '../stores/evaluationCardStore';

const { t } = useI18n();

const evaluationCardStore = useEvaluationCardStore();
const { interaction, queue } = storeToRefs(evaluationCardStore);
const { openQueueInteraction } = useEvaluationQueueNavigation();

const nextPosition = computed(() =>
	interaction.value.status === InteractionStatus.Pending
		? queue.value.position + 1
		: queue.value.position,
);

const position = computed(() =>
	t('evaluationCard.queue.position', {
		n: queue.value.position,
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
