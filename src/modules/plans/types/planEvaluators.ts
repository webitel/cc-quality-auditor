import type { UsersAPI } from '@webitel/api-services/api';
import type { ComputedRef, Ref } from 'vue';

import type { Plan, PlanEvaluator } from './plan';

export type PlanEvaluatorOption = PlanEvaluator & {
	key: string;
	label: string;
};

export type UsePlanEvaluatorsOptions = {
	plan: Ref<Plan>;
};

export type UsePlanEvaluatorsReturn = {
	evaluatorOptions: ComputedRef<PlanEvaluatorOption[]>;
	updateEvaluators: (items: PlanEvaluatorOption[]) => void;
	searchEvaluators: (
		params: Parameters<typeof UsersAPI.getLookup>[0],
	) => Promise<{
		items: PlanEvaluatorOption[];
		next: boolean;
	}>;
};
