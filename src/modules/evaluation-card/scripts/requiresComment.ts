import type { EngineQuestionAnswer } from '@webitel/api-services/gen/models';
import { EngineAuditQuestionType } from '@webitel/api-services/gen/models';

import type { EvaluationCardCriterion } from '../types/evaluationCardCriterion';

export const requiresComment = (
	question: EvaluationCardCriterion,
	score: EngineQuestionAnswer['score'],
) => {
	switch (question.type) {
		case EngineAuditQuestionType.QuestionScore:
			return (
				question.requireComment &&
				score != null &&
				score <= question.commentThreshold
			);
		case EngineAuditQuestionType.QuestionOption:
			return !!question.options.find((option) => option.score === score)
				?.requireComment;
		default:
			return question.requireComment && score === 1;
	}
};
