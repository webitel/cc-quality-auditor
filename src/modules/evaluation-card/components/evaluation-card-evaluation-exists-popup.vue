<template>
  <wt-popup
    class="evaluation-card-evaluation-exists-popup"
    :size="ComponentSize.SM"
    @close="emit('close')"
  >
    <template #title>
      {{ $t('evaluationCard.evaluationExists.title') }}
    </template>
    <template #main>
      <div class="evaluation-card-evaluation-exists-popup__content">
        <wt-icon
          icon="attention"
          :color="IconColor.ERROR"
        />
        <p>{{ $t('evaluationCard.evaluationExists.popupDescription') }}</p>
      </div>
    </template>
    <template #actions>
      <wt-button @click="emit('close')">
        {{ $t('reusable.ok') }}
      </wt-button>
    </template>
  </wt-popup>
</template>

<script setup lang="ts">
import { ComponentSize, IconColor } from '@webitel/ui-sdk/enums';

const emit = defineEmits<{
	close: [];
}>();
</script>

<style scoped>
.evaluation-card-evaluation-exists-popup__content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-lg) 0;
  text-align: center;
}
</style>
