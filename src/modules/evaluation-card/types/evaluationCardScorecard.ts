import type {
	WebitelAuditV1Group,
	WebitelAuditV1Scorecard,
} from '@webitel/api-services/gen/models';

import type { EvaluationCardCriterion } from './evaluationCardCriterion';

export type EvaluationCardScorecardItem = {
	criterion?: EvaluationCardCriterion;
	group?: Omit<WebitelAuditV1Group, 'criteria'> & {
		criteria?: EvaluationCardCriterion[];
	};
};

export type EvaluationCardScorecard = Omit<WebitelAuditV1Scorecard, 'items'> & {
	items?: EvaluationCardScorecardItem[];
};
