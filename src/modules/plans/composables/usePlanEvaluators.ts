import { TeamsAPI, UsersAPI } from '@webitel/api-services/api';
import type { EngineLookup } from '@webitel/api-services/gen/models';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

import type { PlanEvaluator } from '../types/plan';
import type {
	PlanEvaluatorOption,
	UsePlanEvaluatorsOptions,
	UsePlanEvaluatorsReturn,
} from '../types/planEvaluators';

export const usePlanEvaluators = ({
	plan,
}: UsePlanEvaluatorsOptions): UsePlanEvaluatorsReturn => {
	const { t } = useI18n();

	const toOption = (evaluator: PlanEvaluator): PlanEvaluatorOption => ({
		...evaluator,
		key: `${evaluator.type}-${evaluator.id}`,
		label:
			evaluator.type === 'team'
				? `${evaluator.name} (${t('plans.assignment.team')})`
				: evaluator.name,
	});

	const toOptions = (items: EngineLookup[], type: PlanEvaluator['type']) =>
		items.map((item) =>
			toOption({
				...item,
				type,
			}),
		);

	const evaluatorOptions = computed(() =>
		(plan.value.evaluators ?? []).map(toOption),
	);

	const updateEvaluators = (items: PlanEvaluatorOption[]) => {
		plan.value.evaluators = items.map(
			({ key, label, ...evaluator }) => evaluator,
		);
	};

	const searchEvaluators: UsePlanEvaluatorsReturn['searchEvaluators'] = async (
		params,
	) => {
		const [users, teams] = await Promise.all([
			UsersAPI.getLookup(params),
			TeamsAPI.getLookup(params),
		]);
		return {
			items: [
				...toOptions(users.items, 'user'),
				...toOptions(teams.items, 'team'),
			],
			next: !!(users.next || teams.next),
		};
	};

	return {
		evaluatorOptions,
		updateEvaluators,
		searchEvaluators,
	};
};
