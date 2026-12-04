<template>
  <wt-input-text
    v-if="isVariable"
    v-model:model-value="model"
    :label="t('vocabulary.values', 1)"
    :regle-validation="r$.$fields.value"
    placeholder="key=value"
    required
  />
  <component
    :is="filterConfig.valueInputComponent"
    v-else
    :class="{ 'plan-condition-value-field__duration': isDuration }"
    v-model="model"
    :filter-config="filterConfig"
    disable-validation
    @update:invalid="emit('update:invalid', $event)"
  />
</template>

<script setup lang="ts">
import { useRegleSchema } from '@regle/schemas';
import { createFilterConfig, FilterOption } from '@webitel/ui-datalist/filters';
import { provideFilterReadAccess } from '@webitel/ui-sdk/modules/Userinfo';
import { computed, reactive, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { z } from 'zod';

import { useUserinfoStore } from '../../userinfo/userInfoStore';

const { field } = defineProps<{
	field: FilterOption;
}>();

const model = defineModel<unknown>({
	required: true,
});

const emit = defineEmits<{
	'update:invalid': [
		boolean,
	];
}>();

const { t } = useI18n();
const { hasReadAccess } = useUserinfoStore();

provideFilterReadAccess(() => hasReadAccess);

const isVariable = computed(() => field === FilterOption.Variable);

const isDuration = computed(() => field === FilterOption.TalkDuration);

const filterConfig = computed(() =>
	createFilterConfig({
		name: field,
	}),
);

const schema = computed(() =>
	z.object({
		value: z.string().regex(/^[^=]+=.+$/, {
			error: t('plans.conditions.variableFormat'),
		}),
	}),
);

const { r$ } = useRegleSchema(
	reactive({
		value: model,
	}),
	schema,
	{
		autoDirty: true,
	},
);

watch(
	() => r$.$fields.value.$invalid,
	(invalid) => {
		if (isVariable.value) emit('update:invalid', invalid);
	},
	{
		immediate: true,
	},
);
</script>

<style lang="scss" scoped>
.plan-condition-value-field__duration {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}
</style>
