import { computed, ref, toValue, watch } from 'vue';

import type {
	UsePlanConditionsPaginationOptions,
	UsePlanConditionsPaginationReturn,
} from '../types/planConditionsPagination';

export const usePlanConditionsPagination = ({
	conditions,
}: UsePlanConditionsPaginationOptions): UsePlanConditionsPaginationReturn => {
	const page = ref(1);
	const size = ref(20);

	const pageConditions = computed(() =>
		toValue(conditions).slice(
			(page.value - 1) * size.value,
			page.value * size.value,
		),
	);

	const next = computed(
		() => page.value * size.value < toValue(conditions).length,
	);

	const updatePage = (value: number) => {
		page.value = value;
	};

	const updateSize = (value: number) => {
		size.value = value;
		updatePage(1);
	};

	watch(pageConditions, () => {
		if (!pageConditions.value.length && page.value > 1)
			updatePage(page.value - 1);
	});

	return {
		page,
		size,
		next,
		pageConditions,
		updatePage,
		updateSize,
	};
};
