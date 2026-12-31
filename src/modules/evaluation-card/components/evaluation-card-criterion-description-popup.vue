<template>
  <wt-popup @close="emit('close')">
    <template #title>
      {{ $t('evaluationCard.criterionDescription') }}
    </template>
    <template #main>
      <p class="evaluation-card-criterion-description-popup__text">
        {{ description }}
      </p>
    </template>
    <template #actions>
      <wt-button
        :color="ButtonColor.SECONDARY"
        @click="emit('close')"
      >
        {{ $t('reusable.close') }}
      </wt-button>
    </template>
  </wt-popup>
</template>

<script setup lang="ts">
import { ButtonColor } from '@webitel/ui-sdk/enums';

defineProps<{
	description: string;
}>();

const emit = defineEmits<{
	close: [];
}>();
</script>

<style scoped>
.evaluation-card-criterion-description-popup__text {
  white-space: pre-line;
}
</style>
