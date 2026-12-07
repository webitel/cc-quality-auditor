<template>
  <div class="table-section__table-wrapper">
    <wt-table
      v-model:selected="selected"
      :data="pageConditions"
      :headers="headers"
    >
      <template #field="{ item }">
        {{ t(getConditionFieldLocale(item.field)) }}
      </template>
      <template #value="{ item }">
        <wt-display-chip-items
          v-if="Array.isArray(item.value)"
          :items="getLookupItems(item)"
        />
        <template v-else>
          {{ getValueText(item) }}
        </template>
      </template>
      <template #actions="{ item }">
        <wt-icon-action
          :disabled="disableUserInput"
          action="edit"
          @click="emit('edit', item)"
        />
        <wt-icon-action
          :disabled="disableUserInput"
          action="delete"
          @click="emit('delete', [item])"
        />
      </template>
    </wt-table>
    <wt-pagination
      :next="next"
      :prev="page > 1"
      :size="size"
      debounce
      @change="updateSize"
      @next="updatePage(page + 1)"
      @prev="updatePage(page - 1)"
    />
  </div>
</template>

<script setup lang="ts">
import { FilterOption } from '@webitel/ui-datalist/filters';
import { WtDisplayChipItems } from '@webitel/ui-sdk/components';
import { convertDuration } from '@webitel/ui-sdk/scripts';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

import { useUserAccessControl } from '../../../app/composables/useUserAccessControl';
import { usePlanConditionLookups } from '../composables/usePlanConditionLookups';
import { usePlanConditionsPagination } from '../composables/usePlanConditionsPagination';
import { getConditionFieldLocale } from '../scripts/getConditionFieldLocale';
import type { PlanCondition, TalkDurationValue } from '../types/plan';

defineOptions({
	components: {
		WtDisplayChipItems,
	},
});

const { conditions } = defineProps<{
	conditions: PlanCondition[];
}>();

const { disableUserInput } = useUserAccessControl();

const selected = defineModel<PlanCondition[]>('selected', {
	required: true,
});

const emit = defineEmits<{
	delete: [
		PlanCondition[],
	];
	edit: [
		PlanCondition,
	];
}>();

const { t } = useI18n();

const headers = computed(() => [
	{
		value: 'field',
		text: t('vocabulary.column', 1),
	},
	{
		value: 'value',
		text: t('vocabulary.values', 1),
	},
]);

const { page, size, next, pageConditions, updatePage, updateSize } =
	usePlanConditionsPagination({
		conditions: () => conditions,
	});

const { getLookupItems } = usePlanConditionLookups({
	conditions: pageConditions,
});

const getValueText = ({ field, value }: PlanCondition) => {
	if (field === FilterOption.CallDirection)
		return t(`calls.direction.${value}`);
	if (field !== FilterOption.TalkDuration) return value;
	const { from, to } = value as TalkDurationValue;
	return `${convertDuration(from)} - ${convertDuration(to)}`;
};
</script>
