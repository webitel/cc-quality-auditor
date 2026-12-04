export const PlanVolume = {
	All: 'all',
	Percent: 'percent',
} as const;

export type PlanVolume = (typeof PlanVolume)[keyof typeof PlanVolume];
