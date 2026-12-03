import type { ChannelType } from '@webitel/api-services/enums';
import type { EngineLookup } from '@webitel/api-services/gen/models';

export type PlanEvaluator = EngineLookup & {
	type: 'user' | 'team';
};

export type PlanListItem = {
	id: string;
	name: string;
	description?: string;
	interactionTypes: ChannelType[];
	scorecard?: EngineLookup;
	evaluators: PlanEvaluator[];
	open: number;
	overdue: number;
	enabled: boolean;
	removePending?: boolean;
	hasCompleted?: boolean;
	priority: number;
	createdAt?: string;
	createdBy?: EngineLookup;
	updatedAt?: string;
	updatedBy?: EngineLookup;
};

export type Plan = {
	id?: string;
	name: string;
	description?: string;
	interactionTypes: ChannelType[];
	priority: number;
	enabled: boolean;
	open?: number;
	removePending?: boolean;
};

export type GetPlansParams = {
	page?: number;
	size?: number;
	sort?: string;
	fields?: string[];
	search?: string;
	interactionType?: ChannelType[];
	scorecard?: string[];
};
