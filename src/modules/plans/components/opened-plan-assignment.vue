<template>
  <div class="opened-plan-assignment">
    <slot name="tabs" />
    <section class="opened-card-input-grid">
      <div class="opened-plan-assignment__column">
        <wt-multi-select
          :disabled="disableUserInput"
          :model-value="evaluatorOptions"
          :label="t('plans.evaluators')"
          :search-method="searchEvaluators"
          :regle-validation="validationFields?.evaluators"
          data-key="key"
          required
          @update:model-value="updateEvaluators"
        />
        <wt-single-select
          :disabled="disableUserInput"
          v-model:model-value="modelValue.volume"
          :label="t('plans.assignment.volume')"
          :options="volumeOptions"
          :show-clear="false"
          option-value="id"
        />
      </div>
      <div class="opened-plan-assignment__timing">
        <wt-input-number
          :disabled="disableUserInput"
          v-model:model-value="modelValue.dueIn"
          :label="t('plans.assignment.dueIn')"
          :regle-validation="validationFields?.dueIn"
          :min="1"
        />
        <wt-single-select
          :disabled="disableUserInput"
          v-model:model-value="modelValue.dueInUnit"
          :options="dueInUnitOptions"
          :show-clear="false"
          option-value="id"
        />
        <wt-input-number
          :disabled="disableUserInput"
          v-if="modelValue.volume === PlanVolume.Percent"
          v-model:model-value="modelValue.percent"
          :label="t('plans.assignment.percent')"
          :regle-validation="validationFields?.percent"
          :min="1"
          :max="99"
        />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import type { RegleSchemaFieldStatus } from '@regle/schemas';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

import { useUserAccessControl } from '../../../app/composables/useUserAccessControl';
import { usePlanEvaluators } from '../composables/usePlanEvaluators';
import { PlanDueInUnit } from '../enums/PlanDueInUnit.enum';
import { PlanVolume } from '../enums/PlanVolume.enum';
import type { Plan } from '../types/plan';

const modelValue = defineModel<Plan>({
	required: true,
});

defineProps<{
	validationFields?: {
		[K in keyof Plan]?: RegleSchemaFieldStatus<Plan[K]>;
	};
}>();

const { disableUserInput } = useUserAccessControl();

const { t } = useI18n();

const { evaluatorOptions, updateEvaluators, searchEvaluators } =
	usePlanEvaluators({
		plan: modelValue,
	});

const getOptions = (values: Record<string, string>, locale: string) =>
	Object.values(values).map((id) => ({
		id,
		label: t(`${locale}.${id}`),
	}));

const volumeOptions = computed(() =>
	getOptions(PlanVolume, 'plans.assignment.volumes'),
);

const dueInUnitOptions = computed(() =>
	getOptions(PlanDueInUnit, 'plans.assignment.units'),
);
</script>

<style lang="scss" scoped>
.opened-plan-assignment {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.opened-plan-assignment__column {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.opened-plan-assignment__timing {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: end;
  gap: var(--spacing-sm) var(--spacing-xs);
}
</style>
