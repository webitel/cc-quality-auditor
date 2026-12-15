import { CriterionType } from '../enums/CriterionType.enum';
import type { EvaluationCardAnswer } from '../types/evaluationCardAnswer';
import type { EvaluationCardCriterion } from '../types/evaluationCardCriterion';

export const requiresComment = (
	criterion: EvaluationCardCriterion,
	answer?: EvaluationCardAnswer,
) => {
	const { score, optionId, yes } = answer ?? {};
	switch (Object.values(CriterionType).find((type) => criterion[type])) {
		case CriterionType.Score:
			return (
				criterion.score.commentThreshold != null &&
				score != null &&
				score <= criterion.score.commentThreshold
			);
		case CriterionType.Choice:
			return !!criterion.choice.options?.find(({ id }) => id === optionId)
				?.commentRequired;
		case CriterionType.Yes:
			return yes && (criterion.yes.commentRequired || criterion.yes.critical);
	}
};
