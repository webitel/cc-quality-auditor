import { ChannelType } from '@webitel/api-services/enums';

import { InteractionType } from '../../../interactions/enums/InteractionType.enum';

export const scorecardsMock = [
	{
		id: '9001',
		name: 'Scorecard 1',
		enabled: true,
		editable: true,
		types: [
			InteractionType[ChannelType.Call],
		],
		items: [
			{
				group: {
					id: '0f6c2a10-1b2d-4c3e-8f40-000000000001',
					name: 'Greeting',
					criteria: [
						{
							id: '3f1c2a7e-5b8d-4e21-9c0a-000000000001',
							text: 'Agent greeted the customer',
							description:
								'The agent introduced themselves and the company.\nThe greeting was polite and clear.',
							required: true,
							allow_na: true,
							weight: 2,
							score: {
								scale: {
									first: 0,
									last: 5,
								},
								comment_threshold: 2,
							},
						},
						{
							id: '3f1c2a7e-5b8d-4e21-9c0a-000000000002',
							text: 'Customer identification',
							required: false,
							allow_na: true,
							weight: 1,
							choice: {
								options: [
									{
										id: '5d2e7a01-9c4b-4f63-a8e2-000000000001',
										name: 'Fully identified',
										score: 3,
									},
									{
										id: '5d2e7a01-9c4b-4f63-a8e2-000000000002',
										name: 'Identified after a hint',
										score: 1,
										comment_required: true,
									},
									{
										id: '5d2e7a01-9c4b-4f63-a8e2-000000000003',
										name: 'Partially identified',
										score: 1,
									},
								],
							},
						},
					],
				},
			},
			{
				criterion: {
					id: '3f1c2a7e-5b8d-4e21-9c0a-000000000003',
					text: 'Problem solving',
					required: true,
					allow_na: false,
					weight: 3,
					score: {
						scale: {
							first: -15,
							last: 15,
						},
					},
				},
			},
			{
				criterion: {
					id: '3f1c2a7e-5b8d-4e21-9c0a-000000000004',
					text: 'Rude behavior',
					required: false,
					allow_na: false,
					weight: 1,
					yes: {
						critical: true,
						comment_required: true,
					},
				},
			},
			{
				criterion: {
					id: '3f1c2a7e-5b8d-4e21-9c0a-000000000005',
					text: 'Follow-up offered',
					required: false,
					allow_na: true,
					weight: 1,
					yes: {
						critical: false,
						comment_required: false,
					},
				},
			},
		],
	},
	{
		id: '9002',
		name: 'Scorecard 2',
		enabled: true,
		editable: true,
		types: [
			InteractionType[ChannelType.Call],
			InteractionType[ChannelType.Chat],
		],
		items: [
			{
				criterion: {
					id: '3f1c2a7e-5b8d-4e21-9c0a-000000000006',
					text: 'Communication quality',
					required: true,
					allow_na: false,
					weight: 1,
					score: {
						scale: {
							first: 0,
							last: 10,
						},
						comment_threshold: 3,
					},
				},
			},
			{
				criterion: {
					id: '3f1c2a7e-5b8d-4e21-9c0a-000000000007',
					text: 'Script followed',
					required: false,
					allow_na: false,
					weight: 1,
					yes: {
						critical: false,
						comment_required: true,
					},
				},
			},
		],
	},
	{
		id: '9003',
		name: 'Scorecard 3',
		enabled: true,
		editable: true,
		types: [
			InteractionType[ChannelType.Chat],
		],
		items: [
			{
				criterion: {
					id: '3f1c2a7e-5b8d-4e21-9c0a-000000000008',
					text: 'Resolution',
					required: true,
					allow_na: false,
					weight: 1,
					choice: {
						options: [
							{
								id: '5d2e7a01-9c4b-4f63-a8e2-000000000004',
								name: 'Resolved',
								score: 5,
							},
							{
								id: '5d2e7a01-9c4b-4f63-a8e2-000000000005',
								name: 'Not resolved',
								score: 0,
								comment_required: true,
							},
						],
					},
				},
			},
		],
	},
	{
		id: '9004',
		name: 'Scorecard 4',
		enabled: false,
		editable: true,
		types: [
			InteractionType[ChannelType.Call],
		],
		items: [],
	},
];
