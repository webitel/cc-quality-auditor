export const PlanDueInUnit = {
	Hours: 'hours',
	Days: 'days',
} as const;

export type PlanDueInUnit = (typeof PlanDueInUnit)[keyof typeof PlanDueInUnit];
