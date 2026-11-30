import type { EngineAuditForm } from '@webitel/api-services/gen/models';
import type { AuditFormGroupModel } from '@webitel/ui-sdk/src/modules/AuditForm/scripts/criteriaTree';

export type EvaluationCardScorecard = EngineAuditForm & {
	criteriaGroups?: AuditFormGroupModel[];
};
