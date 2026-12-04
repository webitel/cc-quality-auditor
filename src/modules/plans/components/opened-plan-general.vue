<template>
  <div class="opened-plan-general">
    <slot name="tabs" />
    <section class="opened-card-input-grid">
      <div class="opened-plan-general__column">
        <wt-input-text
          v-model:model-value="modelValue.name"
          :label="t('reusable.name')"
          :regle-validation="validationFields?.name"
          required
        />
        <wt-multi-select
          v-model:model-value="modelValue.interactionTypes"
          :label="t('objects.interactionType.interactionType')"
          :options="interactionTypeOptions"
          :regle-validation="validationFields?.interactionTypes"
          option-value="id"
          chips-view
          required
        />
        <div>
          <wt-input-number
            v-model:model-value="modelValue.priority"
            :label="t('vocabulary.priority')"
            :regle-validation="validationFields?.priority"
            :min="0"
          />
          <p class="opened-plan-general__hint typo-body-2">
            {{ t('plans.priorityHint') }}
          </p>
        </div>
        <wt-switcher
          v-model:model-value="modelValue.enabled"
          :label="t('reusable.state')"
        />
      </div>
      <wt-textarea
        v-model:model-value="modelValue.description"
        :label="t('vocabulary.description')"
      />
    </section>
  </div>
</template>

<script setup lang="ts">
import type { RegleSchemaFieldStatus } from '@regle/schemas';
import { ChannelType } from '@webitel/api-services/enums';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

import type { Plan } from '../types/plan';

const modelValue = defineModel<Plan>({
	required: true,
});

defineProps<{
	validationFields?: {
		[K in keyof Plan]?: RegleSchemaFieldStatus<Plan[K]>;
	};
}>();

const { t } = useI18n();

const interactionTypeOptions = computed(() =>
	[
		ChannelType.Call,
		ChannelType.Chat,
		ChannelType.Email,
	].map((id) => ({
		id,
		label: t(`objects.interactionType.${id}`),
	})),
);
</script>

<style lang="scss" scoped>
.opened-plan-general {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.opened-plan-general__column {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.opened-plan-general__hint {
  margin-top: var(--spacing-2xs);
}
</style>
