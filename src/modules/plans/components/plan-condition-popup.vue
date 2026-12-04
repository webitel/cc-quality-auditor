<template>
  <wt-popup
    class="plan-condition-popup"
    size="sm"
    overflow
    @close="emit('close')"
  >
    <template #title>
      {{ t(`plans.conditions.${condition ? 'editCondition' : 'addCondition'}`) }}
    </template>
    <template #main>
      <div class="plan-condition-popup__content">
        <wt-single-select
          :model-value="draft.field"
          :label="t('vocabulary.column', 1)"
          :options="fieldOptions"
          :show-clear="false"
          option-value="id"
          @update:model-value="changeField"
        />
        <plan-condition-value-field
          :key="draft.field"
          v-model="draft.value"
          :field="draft.field"
          @update:invalid="isValueInvalid = $event"
        />
      </div>
    </template>
    <template #actions>
      <wt-button
        :disabled="isValueInvalid"
        @click="save"
      >
        {{ t('reusable.save') }}
      </wt-button>
      <wt-button
        color="secondary"
        @click="emit('close')"
      >
        {{ t('reusable.close') }}
      </wt-button>
    </template>
  </wt-popup>
</template>

<script setup lang="ts">
import { FilterOption } from '@webitel/ui-datalist/filters';
import { computed, ref, toRaw } from 'vue';
import { useI18n } from 'vue-i18n';

import { getConditionFieldLocale } from '../scripts/getConditionFieldLocale';
import type { PlanCondition } from '../types/plan';
import PlanConditionValueField from './plan-condition-value-field.vue';

const props = defineProps<{
	condition?: PlanCondition;
	usedFields: FilterOption[];
}>();

const emit = defineEmits<{
	close: [];
	save: [
		condition: PlanCondition,
	];
}>();

const { t } = useI18n();

const conditionFields = [
	FilterOption.Agent,
	FilterOption.Team,
	FilterOption.Queue,
	FilterOption.CallDirection,
	FilterOption.TalkDuration,
	FilterOption.Variable,
];

const fieldOptions = computed(() =>
	conditionFields
		.filter(
			(field) =>
				field === FilterOption.Variable ||
				field === props.condition?.field ||
				!props.usedFields.includes(field),
		)
		.map((id) => ({
			id,
			label: t(getConditionFieldLocale(id)),
		})),
);

const draft = ref<PlanCondition>(
	props.condition
		? structuredClone(toRaw(props.condition))
		: {
				field: fieldOptions.value[0].id,
				value: null,
			},
);

const isValueInvalid = ref(true);

const changeField = (field: FilterOption) => {
	draft.value = {
		field,
		value: null,
	};
};

const save = () => {
	emit('save', draft.value);
};
</script>

<style lang="scss" scoped>
.plan-condition-popup__content {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}
</style>
