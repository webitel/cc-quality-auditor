import { AuditorSections } from '@webitel/ui-sdk/enums';

export const EvaluationsTabName = {
	MyQueue: `${AuditorSections.Evaluations}-my-queue`,
	RatedByMe: `${AuditorSections.Evaluations}-rated-by-me`,
} as const;
