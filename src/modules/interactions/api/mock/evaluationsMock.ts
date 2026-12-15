export const evaluationsMock = {
	'9001': {
		answers: [
			{
				criterion_id: '3f1c2a7e-5b8d-4e21-9c0a-000000000001',
				na: true,
			},
			{
				criterion_id: '3f1c2a7e-5b8d-4e21-9c0a-000000000002',
				option_id: '5d2e7a01-9c4b-4f63-a8e2-000000000002',
				comment:
					'The agent identified the customer only after a hint from the system. The customer had to repeat the contract number twice before the agent found the account.',
				updated_by: {
					id: '1',
					name: 'Evaluator 2',
				},
				updated_at: '1796137200000',
			},
			{
				criterion_id: '3f1c2a7e-5b8d-4e21-9c0a-000000000003',
				score: 10,
			},
			{
				criterion_id: '3f1c2a7e-5b8d-4e21-9c0a-000000000004',
				yes: true,
				comment: 'The agent interrupted the customer twice.',
			},
			{
				criterion_id: '3f1c2a7e-5b8d-4e21-9c0a-000000000005',
				yes: true,
			},
		],
		comment: 'Good call, the issue was resolved.',
		select_yes_count: '1',
		critical_count: '1',
	},
	'9002': {
		answers: [
			{
				criterion_id: '3f1c2a7e-5b8d-4e21-9c0a-000000000006',
				score: 4,
			},
			{
				criterion_id: '3f1c2a7e-5b8d-4e21-9c0a-000000000007',
				yes: true,
			},
		],
		comment: 'Script was followed.',
		select_yes_count: '1',
		critical_count: '0',
	},
};
