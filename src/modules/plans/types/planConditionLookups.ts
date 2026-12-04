import type { EngineLookup } from '@webitel/api-services/gen/models';
import type { MaybeRefOrGetter } from 'vue';

import type { PlanCondition } from './plan';

export type UsePlanConditionLookupsOptions = {
	conditions: MaybeRefOrGetter<PlanCondition[]>;
};

export type UsePlanConditionLookupsReturn = {
	getLookupItems: (condition: PlanCondition) => EngineLookup[];
};
