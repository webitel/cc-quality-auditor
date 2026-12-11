import { ChannelType } from '@webitel/api-services/enums';
import { EngineAuditQuestionType } from '@webitel/api-services/gen/models';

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
		criteria_groups: [
			{
				id: 'group-1',
				name: 'Greeting',
				position: 0,
			},
		],
		questions: [
			{
				id: 'question-1',
				group_id: 'group-1',
				position: 0,
				type: EngineAuditQuestionType.QuestionScore,
				question: 'Agent greeted the customer',
				required: true,
				min: 0,
				max: 5,
				allow_na: true,
				description:
					'The agent introduced themselves and the company.\nThe greeting was polite and clear.',
			},
			{
				id: 'question-2',
				group_id: 'group-1',
				position: 1,
				type: EngineAuditQuestionType.QuestionOption,
				question: 'Customer identification',
				required: false,
				allow_na: true,
				options: [
					{
						name: 'Fully identified',
						score: 10,
					},
					{
						name: 'Partially identified',
						score: 5,
					},
					{
						name: 'Not identified',
						score: 0,
						require_comment: true,
					},
				],
			},
			{
				id: 'question-3',
				position: 2,
				type: EngineAuditQuestionType.QuestionScore,
				question: 'Problem solving',
				required: true,
				min: -5,
				max: 10,
				allow_na: true,
				require_comment: true,
				comment_threshold: 0,
			},
			{
				id: 'question-4',
				position: 3,
				type: EngineAuditQuestionType.QuestionYes,
				question: 'Rude behavior',
				required: false,
				critical_violation: true,
				require_comment: true,
			},
			{
				id: 'question-5',
				position: 4,
				type: EngineAuditQuestionType.QuestionYes,
				question: 'Follow-up offered',
				required: false,
				allow_na: true,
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
		criteria_groups: [],
		questions: [
			{
				id: 'question-6',
				position: 0,
				type: EngineAuditQuestionType.QuestionScore,
				question: 'Call quality',
				required: true,
				min: 1,
				max: 5,
			},
			{
				id: 'question-7',
				position: 1,
				type: EngineAuditQuestionType.QuestionYes,
				question: 'Script followed',
				required: false,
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
		criteria_groups: [],
		questions: [
			{
				id: 'question-8',
				position: 0,
				type: EngineAuditQuestionType.QuestionOption,
				question: 'Resolution',
				required: true,
				options: [
					{
						name: 'Resolved',
						score: 10,
					},
					{
						name: 'Not resolved',
						score: 0,
					},
				],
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
		criteria_groups: [],
		questions: [],
	},
];
