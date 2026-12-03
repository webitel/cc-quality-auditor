<template>
  <wt-popup
    class="plans-disable-popup"
    size="sm"
    @close="emit('close')"
  >
    <template #title>
      {{ t('plans.disable.title') }}
    </template>
    <template #main>
      <div class="plans-disable-popup__content">
        <wt-icon
          icon="attention"
          color="error"
        />
        <p>{{ t('plans.disable.popupDescription', plan.open) }}</p>
        <wt-checkbox
          v-model:selected="isRemovePending"
          :label="t('plans.disable.removeFromQueues')"
        />
      </div>
    </template>
    <template #actions>
      <div class="plans-disable-popup__actions">
        <wt-button
          :color="isRemovePending ? 'error' : 'primary'"
          @click="emit('confirm', isRemovePending)"
        >
          {{ t('plans.disable.action') }}
        </wt-button>
        <wt-button
          color="secondary"
          @click="emit('close')"
        >
          {{ t('reusable.cancel') }}
        </wt-button>
      </div>
    </template>
  </wt-popup>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';

import type { PlanListItem } from '../types/plan';

defineProps<{
	plan: PlanListItem;
}>();

const emit = defineEmits<{
	close: [];
	confirm: [
		removePending: boolean,
	];
}>();

const { t } = useI18n();

const isRemovePending = ref(false);
</script>

<style lang="scss" scoped>
.plans-disable-popup__content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-xs);
  padding-block: var(--spacing-lg) var(--spacing-md);
  text-align: center;
}

.plans-disable-popup__actions {
  display: flex;
  gap: var(--spacing-sm);
}
</style>
