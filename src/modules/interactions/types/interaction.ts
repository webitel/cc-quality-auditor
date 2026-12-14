import type {
	InteractionHandledBy,
	InteractionStatus,
} from '@webitel/api-services/enums';
import type {
	EngineCallFile,
	EngineEndpoint,
	EngineHistoryCall,
	EngineHistoryCallCallForm,
	EngineLookup,
	EngineTranscriptLookup,
} from '@webitel/api-services/gen/models';
import type { ExportOptions } from '@webitel/ui-sdk/src/modules/CSVExport/composables/useExportFile';

import type { EvaluationCardAnswer } from '../../evaluation-card/types/evaluationCardAnswer';
import type { InteractionType } from '../enums/InteractionType.enum';

export type InteractionsRange = {
	from?: number | null;
	to?: number | null;
};

export type InteractionCall = EngineHistoryCall & {
	forms?: (EngineHistoryCallCallForm & {
		form_fields?: Record<string, string>;
	})[];
};

export type InteractionChatVariables = Record<
	string,
	{
		value: string;
	}
>;

export type InteractionResponseItem = {
	type: InteractionType;
	id: string;
	parentId: string;
	createdAt: string;
	handledBy: InteractionHandledBy;
	direction: string;
	from?: EngineEndpoint;
	to?: EngineEndpoint;
	contact?: EngineLookup;
	agent?: EngineLookup;
	team?: EngineLookup;
	source?: EngineLookup;
	duration: number;
	status: InteractionStatus;
	evaluation?: {
		id: string;
		assignee?: EngineLookup;
		plan?: EngineLookup;
		dueAt?: string;
		scorecard?: EngineLookup;
		allowChangeScorecard?: boolean;
		score?: number;
		ratedAt?: string;
		skipReason?: string;
		skippedBy?: EngineLookup;
		skippedAt?: string;
	};
	call?: InteractionCall;
	chat?: {
		firstResponseSec?: number;
		messageCount?: number;
		variables?: InteractionChatVariables;
		forms?: InteractionCall['forms'];
	};
	csat?: {
		comment?: string;
		answeredAt?: string;
	};
};

export type InteractionsListItem = {
	id: string;
	type: InteractionType;
	parentId: string;
	interactionDate: string | null;
	interactionType: InteractionType;
	customer?: string;
	agent?: string;
	team?: string;
	duration: string;
	status: InteractionStatus;
	evaluationId?: string;
	assignee?: string;
	score?: number;
	plan?: string;
	dueDate: string | null;
	isOverdue: boolean;
	ratedAt: string | null;
	scorecard?: string;
	handledBy: InteractionHandledBy;
	source?: string;
	firstResponse?: string;
	messages?: number;
	skipReason?: string;
	skippedBy?: string;
	skippedAt: string | null;
	files: Record<string, EngineCallFile[]>;
	transcripts: EngineTranscriptLookup[];
};

export type InteractionKey = Pick<InteractionsListItem, 'type' | 'id'>;

export type InteractionQueue = {
	position: number;
	hasNext: boolean;
};

export type ExportInteractionsParams = GetInteractionsParams &
	ExportOptions & {
		interactions?: InteractionKey[];
	};

export type EvaluationAnswersParams = {
	answers: Record<string, EvaluationCardAnswer>;
	comment: string;
};

export type SaveEvaluationParams = EvaluationAnswersParams & {
	interaction: InteractionKey;
	scorecardId: string;
};

export type UpdateEvaluationParams = EvaluationAnswersParams & {
	id: string;
};

export type GetInteractionsParams = {
	page?: number;
	size?: number;
	sort?: string | null;
	fields?: string[];
	createdAt?: string | InteractionsRange;
	interactionType?: string[];
	contact?: number[];
	agent?: number[];
	team?: number[];
	talkDuration?: InteractionsRange;
	interactionStatus?: string[];
	user?: number[];
	score?: InteractionsRange;
	dueDate?: string | InteractionsRange;
	ratedAt?: string | InteractionsRange;
	scorecard?: number[];
	interactionHandledBy?: string[];
	firstResponse?: InteractionsRange;
	messages?: InteractionsRange;
	skippedBy?: number[];
	skippedAt?: string | InteractionsRange;
	search?: string;
	fts?: string;
	description?: string;
};
