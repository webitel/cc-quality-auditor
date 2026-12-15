import type { WebitelAuditV1Criterion } from '@webitel/api-services/gen/models';

export type EvaluationCardCriterion = WebitelAuditV1Criterion & {
	required?: boolean;
	weight?: number;
};
