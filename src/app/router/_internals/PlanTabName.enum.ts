import { AuditorSections } from '@webitel/ui-sdk/enums';

export const PlanTabName = {
	General: `${AuditorSections.Plans}-general`,
	Conditions: `${AuditorSections.Plans}-conditions`,
	Assignment: `${AuditorSections.Plans}-assignment`,
	Evaluation: `${AuditorSections.Plans}-evaluation`,
} as const;
