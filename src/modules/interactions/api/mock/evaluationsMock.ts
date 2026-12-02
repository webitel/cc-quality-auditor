export const evaluationsMock = {
	'9001': {
		answers: [
			{
				score: 4,
				comment:
					'The agent greeted the customer by name, introduced themselves and the company, and asked how they could help. The tone was friendly and confident throughout the call.',
			},
			{
				score: 5,
				updated_by: {
					id: '1',
					name: 'Evaluator 2',
				},
				updated_at: '1796137200000',
			},
			{
				score: 'na',
			},
			{
				score: 1,
				comment: 'The agent interrupted the customer twice.',
			},
			{
				score: 1,
			},
		],
		comment: 'Good call, the issue was resolved.',
		select_yes_count: '1',
		critical_count: '1',
	},
	'9002': {
		answers: [
			{
				score: 4,
			},
			{
				score: 1,
			},
		],
		comment: 'Script was followed.',
		select_yes_count: '1',
		critical_count: '0',
	},
};
