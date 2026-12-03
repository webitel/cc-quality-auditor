<template>
  <wt-confirm-dialog
    class="plans-delete-popup"
    :title="t('webitelUI.deleteConfirmationPopup.title')"
    :callback="callback"
    @close="emit('close')"
  >
    <template #main>
      <p class="plans-delete-popup__content">
        {{ t('plans.delete.popupDescription') }}
      </p>
    </template>
    <template #actions="{ isDeleting, confirm, close }">
      <div class="plans-delete-popup__actions">
        <wt-button
          :loading="isDeleting"
          color="error"
          @click="confirm"
        >
          {{ t('reusable.delete') }}
        </wt-button>
        <wt-button
          :disabled="isDeleting"
          color="secondary"
          @click="close"
        >
          {{ t('reusable.cancel') }}
        </wt-button>
      </div>
    </template>
  </wt-confirm-dialog>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';

defineProps<{
	callback: () => Promise<void>;
}>();

const emit = defineEmits<{
	close: [];
}>();

const { t } = useI18n();
</script>

<style lang="scss" scoped>
.plans-delete-popup__content {
  padding-block: var(--spacing-3xl) var(--spacing-2xl);
  text-align: center;
}

.plans-delete-popup__actions {
  display: flex;
  gap: var(--spacing-sm);
}
</style>
