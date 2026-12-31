<template>
  <wt-popup
    class="evaluation-card-evaluation-exists-popup"
    size="sm"
    @close="emit('close')"
  >
    <template #title>
      {{ $t('evaluationCard.evaluationExists.title') }}
    </template>
    <template #main>
      <div class="evaluation-card-evaluation-exists-popup__content">
        <wt-icon
          icon="attention"
          color="error"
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
