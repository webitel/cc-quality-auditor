import type { ComputedRef, MaybeRefOrGetter, Ref } from 'vue';

import type { PlanCondition } from './plan';

export type UsePlanConditionsPaginationOptions = {
	conditions: MaybeRefOrGetter<PlanCondition[]>;
};

export type UsePlanConditionsPaginationReturn = {
	page: Ref<number>;
	size: Ref<number>;
	next: ComputedRef<boolean>;
	pageConditions: ComputedRef<PlanCondition[]>;
	updatePage: (value: number) => void;
	updateSize: (value: number) => void;
};
