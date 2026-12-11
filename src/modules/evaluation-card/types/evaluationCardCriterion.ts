import type { EngineQuestionOption } from '@webitel/api-services/gen/models';
import type { AuditFormQuestionModel } from '@webitel/ui-sdk/src/modules/AuditForm/scripts/criteriaTree';

export type EvaluationCardCriterion = Omit<
	AuditFormQuestionModel,
	'options'
> & {
	requireComment?: boolean;
	commentThreshold?: number;
	options?: (EngineQuestionOption & {
		requireComment?: boolean;
	})[];
};
