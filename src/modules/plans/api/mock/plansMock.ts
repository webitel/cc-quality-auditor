import { ChannelType } from '@webitel/api-services/enums';
import { FilterOption } from '@webitel/ui-datalist/filters';

import { PlanDueInUnit } from '../../enums/PlanDueInUnit.enum';
import { PlanVolume } from '../../enums/PlanVolume.enum';

const day = 24 * 60 * 60 * 1000;
const now = Date.now();

const channelTypes = [
	ChannelType.Call,
	ChannelType.Chat,
	ChannelType.Email,
];

const scorecards = [
	{
		id: '1',
		name: 'Sales call quality',
	},
	{
		id: '2',
		name: 'Support chat quality',
	},
	{
		id: '3',
		name: 'Email etiquette',
	},
];

const evaluators = [
	{
		id: '10',
		name: 'Melisa Norman',
		type: 'user',
	},
	{
		id: '11',
		name: 'John Carter',
		type: 'user',
	},
	{
		id: '12',
		name: 'Quality team',
		type: 'team',
	},
	{
		id: '13',
		name: 'Olena Koval',
		type: 'user',
	},
] as const;

const conditions = [
	{
		field: FilterOption.CallDirection,
		value: 'inbound',
	},
	{
		field: FilterOption.TalkDuration,
		value: {
			from: 120,
			to: 900,
		},
	},
	{
		field: FilterOption.Variable,
		value: 'low_csat_score=1',
	},
	{
		field: FilterOption.Variable,
		value: 'vip=true',
	},
];

const author = {
	id: '1',
	name: 'Admin',
};

export const plansMock = Array.from(
	{
		length: 25,
	},
	(_, index) => ({
		id: `${100 + index}`,
		name: `Plan ${index + 1}`,
		description:
			index % 3 === 0
				? 'Evaluate interactions of new agents during the first month'
				: `Description ${index + 1}`,
		interaction_types: channelTypes.slice(0, (index % 3) + 1),
		scorecard: scorecards[index % scorecards.length],
		allow_change_scorecard: index % 2 === 0,
		transcribe_calls: index % 3 === 0,
		evaluators: evaluators.slice(0, (index % evaluators.length) + 1),
		open: (index * 7) % 13,
		overdue: index % 4 === 0 ? (index % 5) + 1 : 0,
		enabled: index % 5 !== 1,
		has_completed: index % 4 === 2,
		priority: index % 4,
		conditions: conditions.slice(0, (index % conditions.length) + 1),
		volume: index % 3 === 0 ? PlanVolume.Percent : PlanVolume.All,
		percent: index % 3 === 0 ? 25 : 10,
		due_in: index % 4 === 3 ? null : (index % 2) + 1,
		due_in_unit: index % 2 === 0 ? PlanDueInUnit.Days : PlanDueInUnit.Hours,
		created_at: String(now - (index + 10) * day),
		created_by: author,
		updated_at: String(now - index * day),
		updated_by: author,
	}),
);
