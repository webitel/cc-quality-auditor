import { ChannelType } from '@webitel/api-services/enums';

import { InteractionType } from '../../../modules/interactions/enums/InteractionType.enum';
import { SearchMode } from '../../../modules/interactions/enums/SearchMode.enum';

export default {
	audit: 'Audit',
	scorecards: {
		scorecards: 'Scorecard | Scorecards',
		emptyWorkspace: 'There aren’t scorecards yet',
		usedScorecardCantEdit:
			"This scorecard has evaluations and can't be edited. Open it and use SAVE AS to create a copy.",
		usedScorecardCantDelete: "This scorecard is in use and can't be deleted.",
	},
	interactions: {
		allInteractions: 'All interactions',
		transcribe: 'Transcribe',
		assign: 'Assign',
		assignInteractions: 'Assign interaction | Assign {n} interactions',
		me: '(me)',
		deleteEvaluations: 'Delete evaluations | Delete {n} evaluations',
		evaluationsWillBeDeleted:
			'The evaluation will be deleted. | These evaluations will be deleted.',
		interactionReturnsToNotEvaluated:
			'The interaction returns to Not evaluated.',
		interactionDate: 'Interaction date',
		customer: 'Customer',
		plan: 'Plan',
		contactReason: 'Contact reason',
		contactResult: 'Contact result',
		csat: 'CSAT',
		skipReason: 'Skip reason',
		interactionTypes: {
			[InteractionType[ChannelType.Call]]: ({ linked }) =>
				linked('objects.interactionType.call'),
			[InteractionType[ChannelType.Chat]]: ({ linked }) =>
				linked('objects.interactionType.chat'),
			[InteractionType[ChannelType.Email]]: ({ linked }) =>
				linked('objects.interactionType.email'),
		},
		searchModes: {
			[SearchMode.Search]: 'Regular search',
			[SearchMode.Fts]: 'Full text search',
			[SearchMode.Description]: "Agent's comment",
		},
	},
	plans: {
		allPlans: 'All plans',
		noPlans: 'No plans yet',
		evaluators: 'Evaluators',
		overdue: 'Overdue',
		priorityHint:
			'If an interaction matches several plans, the plan with the higher priority creates the evaluation',
		conditions: {
			title: 'Conditions',
			noConditions: 'No conditions yet',
			addCondition: 'Add condition',
			editCondition: 'Edit condition',
			variableFormat: 'Use the format key=value',
		},
		assignment: {
			title: 'Assignment',
			dueIn: 'Due in',
			volume: 'Volume',
			percent: 'Percent, %',
			volumes: {
				all: 'All',
				percent: 'Percent',
			},
			units: {
				hours: 'hours',
				days: 'days',
			},
			team: 'team',
		},
		evaluation: {
			title: 'Evaluation',
			allowChangeScorecard: 'Allow evaluator to choose another scorecard',
			transcribeCalls: 'Transcribe calls when an evaluation is created',
			transcriptionCallsOnly:
				'Transcription is available for calls only. Add Call to Interaction type on the General tab.',
		},
		disable: {
			action: 'Disable',
			title: 'Disable plan',
			popupDescription:
				"The plan has {count} pending evaluation. It will stay in evaluators' queues. | The plan has {count} pending evaluations. They will stay in evaluators' queues.",
			removeFromQueues: 'Remove them from queues',
		},
		delete: {
			popupDescription:
				'Are you sure you want to delete the plan? This action cannot be undone.',
			withEvaluationsHint:
				"Plan with evaluations can't be deleted. Turn it off instead.",
		},
	},
	startPage: {
		interactions: {
			text: 'Search calls, chats, and emails, assign or evaluate them.',
		},
		plans: {
			text: 'Set which interactions to evaluate, volumes, and evaluators.',
		},
		scorecards: {
			text: 'Create evaluation forms, set criteria weights, and group questions.',
		},
	},
	objects: {
		criterion: 'Criterion | Criteria',
	},
};
