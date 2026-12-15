import type { EngineLookup } from '@webitel/api-services/gen/models';

import type { EvaluationCardAnswer } from './evaluationCardAnswer';
import type { EvaluationCardScorecardItem } from './evaluationCardScorecard';

export type EvaluationCardEvaluationAnswer = EvaluationCardAnswer & {
	criterionId: string;
	updatedAt?: string;
	updatedBy?: EngineLookup;
};

export type EvaluationCardEvaluation = {
	id: string;
	createdAt: string;
	createdBy: EngineLookup;
	updatedAt?: string;
	updatedBy?: EngineLookup;
	ratedUser: EngineLookup;
	scorecard: EngineLookup;
	items: EvaluationCardScorecardItem[];
	answers: EvaluationCardEvaluationAnswer[];
	scoreRequired: number;
	scoreOptional: number;
	selectYesCount: string;
	criticalCount: string;
	comment?: string;
};
