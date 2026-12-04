import type { EngineLookup } from '@webitel/api-services/gen/models';
import type { IWtSysTypeFilterConfig } from '@webitel/ui-datalist/filters';
import { createFilterConfig } from '@webitel/ui-datalist/filters';
import { ref, toValue, watch } from 'vue';

import type { PlanCondition } from '../types/plan';
import type {
	UsePlanConditionLookupsOptions,
	UsePlanConditionLookupsReturn,
} from '../types/planConditionLookups';

export const usePlanConditionLookups = ({
	conditions,
}: UsePlanConditionLookupsOptions): UsePlanConditionLookupsReturn => {
	const getLookupKey = ({ field, value }: PlanCondition) =>
		`${field}:${(value as string[]).join(',')}`;

	const lookupItems = ref<Record<string, EngineLookup[]>>({});

	const getLookupItems = (condition: PlanCondition) =>
		lookupItems.value[getLookupKey(condition)] ?? [];

	const loadLookupItems = async (condition: PlanCondition) => {
		if (!Array.isArray(condition.value)) return;
		const key = getLookupKey(condition);
		if (lookupItems.value[key]) return;
		const { searchRecords } = createFilterConfig({
			name: condition.field,
		}) as IWtSysTypeFilterConfig;
		const { items } = await searchRecords({
			id: condition.value,
			size: -1,
		});
		lookupItems.value[key] = items as EngineLookup[];
	};

	watch(
		() => toValue(conditions),
		(value) => value.forEach(loadLookupItems),
		{
			immediate: true,
		},
	);

	return {
		getLookupItems,
	};
};
