<template>
  <wt-popup
    class="evaluation-card-change-scorecard-popup"
    :size="ComponentSize.SM"
    @close="emit('close')"
  >
    <template #title>
      {{ $t('evaluationCard.changeScorecard.title') }}
    </template>
    <template #main>
      <div class="evaluation-card-change-scorecard-popup__content">
        <wt-icon
          icon="attention"
          :color="IconColor.ERROR"
        />
        <p>{{ $t('evaluationCard.changeScorecard.popupDescription') }}</p>
      </div>
    </template>
    <template #actions>
      <wt-button @click="emit('change')">
        {{ $t('evaluationCard.changeScorecard.action') }}
      </wt-button>
      <wt-button
        :color="ButtonColor.SECONDARY"
        @click="emit('close')"
      >
        {{ $t('reusable.cancel') }}
      </wt-button>
    </template>
  </wt-popup>
</template>

<script setup lang="ts">
import { ButtonColor, ComponentSize, IconColor } from '@webitel/ui-sdk/enums';

const emit = defineEmits<{
	change: [];
	close: [];
}>();
</script>

<style scoped>
.evaluation-card-change-scorecard-popup__content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-sm);
  text-align: center;
}
</style>
