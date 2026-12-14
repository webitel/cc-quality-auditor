export const CriterionType = {
	Score: 'score',
	Choice: 'choice',
	Yes: 'yes',
} as const;

export type CriterionType = (typeof CriterionType)[keyof typeof CriterionType];
