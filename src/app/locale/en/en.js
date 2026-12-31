import { ChannelType, InteractionStatus } from '@webitel/api-services/enums';

import { EvaluationCardTab } from '../../../modules/evaluation-card/enums/EvaluationCardTab.enum';
import { InteractionType } from '../../../modules/interactions/enums/InteractionType.enum';
import { SearchMode } from '../../../modules/interactions/enums/SearchMode.enum';

export default {
	audit: 'Audit',
	scorecards: {
		scorecards: 'Scorecard | Scorecards',
		emptyWorkspace: 'There aren’t scorecards yet',
		usedScorecardCantEdit:
			"This scorecard has evaluations and can't be edited. Open it and use SAVE A COPY to create a copy.",
		usedScorecardCantDelete: "This scorecard is in use and can't be deleted.",
		interactionType: 'Interaction type',
		interactionTypes: {
			[ChannelType.Call]: 'Call',
			[ChannelType.Chat]: 'Chat',
			[ChannelType.Email]: 'Email',
		},
		noPositiveRequiredCriterion:
			'Add at least one required criterion with a maximum score above 0.',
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
	evaluationCard: {
		tabs: {
			[EvaluationCardTab.Conversation]: 'Conversation',
			[EvaluationCardTab.Information]: 'Information',
			[EvaluationCardTab.ScreenRecording]: 'Screen recording',
		},
		evaluation: 'Evaluation',
		selectScorecard: 'Select a scorecard to start the evaluation',
		skip: {
			action: 'Skip',
			title: 'Skip interaction',
			popupDescription:
				'The interaction will be removed from your queue and marked as Skipped.',
			reasonPlaceholder: 'Why are you skipping this interaction?',
		},
		assignedTo: 'Assigned to',
		unavailable: {
			[InteractionStatus.Pending]: "You can't evaluate this interaction",
			[InteractionStatus.Skipped]: 'This interaction was skipped',
		},
		date: 'Date',
		information: {
			unknown: 'Unknown',
			postprocessing: 'Postprocessing',
			empty: 'There is no information yet',
			csatComment: 'CSAT_comment',
			answeredAt: 'Answered at',
		},
		addComment: 'Add a comment',
		clearSection: 'Clear section',
		writeComment: 'Write your comment',
		criterionDescription: 'Criterion description',
		changeScorecard: {
			action: 'Change',
			title: 'Change scorecard',
			popupDescription:
				"Do you want to change the scorecard? Your answers for the current scorecard will be cleared. This can't be undone.",
		},
		answerAllRequired: 'Answer all required criteria',
		evaluationExists: {
			title: 'Evaluation already exists',
			popupDescription:
				"This interaction has already been evaluated. Another user saved an evaluation for this interaction while you were working on it. Your changes weren't saved.",
		},
		queue: {
			position: '{n} of {m}',
			saveAndNext: 'Save and next',
		},
		result: {
			mandatory: 'Mandatory',
			optional: 'Optional',
			selectYes: 'Select "Yes"',
			criticalViolations: 'Critical violations',
			editedBy: 'Edited by',
			less: 'Less',
		},
	},
	startPage: {
		interactions: {
			text: 'Search calls, chats, and emails, assign or evaluate them.',
		},
		scorecards: {
			text: 'Create evaluation forms, set criteria weights, and group questions.',
		},
	},
	objects: {
		criterion: 'Criterion | Criteria',
	},
};
