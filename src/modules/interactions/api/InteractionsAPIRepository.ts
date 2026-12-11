import {
	getDefaultGetListResponse,
	getDefaultInstance,
} from '@webitel/api-services/api/defaults';
import {
	applyTransform,
	merge,
	notify,
	snakeToCamel,
} from '@webitel/api-services/api/transformers';
import type { EngineQuestionAnswer } from '@webitel/api-services/gen/models';

import { getExportBody, getSearchBody } from '../scripts/getRequestBody';
import { toInteractionsListItem } from '../scripts/toInteractionsListItem';
import type {
	ExportInteractionsParams,
	GetInteractionsParams,
	InteractionKey,
	InteractionResponseItem,
} from '../types/interaction';

export const InteractionsUrl = '/v1/audit/interactions';
export const EvaluationsUrl = '/v1/audit/evaluations';

const instance = getDefaultInstance();

const getList = async (params: GetInteractionsParams) => {
	try {
		const response = await instance.post(
			`${InteractionsUrl}/search`,
			getSearchBody(params),
		);
		const { items, next } = applyTransform(response.data, [
			snakeToCamel(),
			merge(getDefaultGetListResponse()),
		]);
		return {
			items: (items as InteractionResponseItem[]).map(toInteractionsListItem),
			next,
		};
	} catch (err) {
		throw applyTransform(err, [
			notify,
		]);
	}
};

const getInteraction = async ({ type, id }: InteractionKey, queue?: string) => {
	try {
		const response = await instance.get(`${InteractionsUrl}/${type}/${id}`, {
			params: {
				queue,
			},
		});
		return applyTransform(response.data, [
			snakeToCamel([
				'variables',
				'form_fields',
			]),
		]) as InteractionResponseItem;
	} catch (err) {
		throw applyTransform(err, [
			notify,
		]);
	}
};

const assign = async ({
	interactions,
	assigneeId,
}: {
	interactions: InteractionKey[];
	assigneeId: string;
}) => {
	try {
		const response = await instance.post(`${EvaluationsUrl}/assign`, {
			interactions,
			assignee_id: assigneeId,
		});
		return response.data;
	} catch (err) {
		throw applyTransform(err, [
			notify,
		]);
	}
};

const deleteEvaluations = async ({ ids }: { ids: string[] }) => {
	try {
		const response = await instance.delete(EvaluationsUrl, {
			params: {
				id: ids,
			},
		});
		return response.data;
	} catch (err) {
		throw applyTransform(err, [
			notify,
		]);
	}
};

const skipEvaluation = async ({
	id,
	reason,
}: {
	id: string;
	reason: string;
}) => {
	try {
		const response = await instance.post(`${EvaluationsUrl}/${id}/skip`, {
			reason,
		});
		return response.data;
	} catch (err) {
		throw applyTransform(err, [
			notify,
		]);
	}
};

const getEvaluation = async (id: string) => {
	try {
		const response = await instance.get(`${EvaluationsUrl}/${id}`);
		return applyTransform(response.data, [
			snakeToCamel(),
		]);
	} catch (err) {
		throw applyTransform(err, [
			notify,
		]);
	}
};

const saveEvaluation = async ({
	interaction,
	scorecardId,
	answers,
	comment,
}: {
	interaction: InteractionKey;
	scorecardId: string;
	answers: EngineQuestionAnswer[];
	comment: string;
}) => {
	try {
		const response = await instance.post(EvaluationsUrl, {
			interaction,
			scorecard_id: scorecardId,
			answers,
			comment,
		});
		return response.data;
	} catch (err) {
		throw applyTransform(err, [
			notify,
		]);
	}
};

const updateEvaluation = async ({
	id,
	answers,
	comment,
}: {
	id: string;
	answers: EngineQuestionAnswer[];
	comment: string;
}) => {
	try {
		const response = await instance.put(`${EvaluationsUrl}/${id}`, {
			answers,
			comment,
		});
		return response.data;
	} catch (err) {
		throw applyTransform(err, [
			notify,
		]);
	}
};

const exportData = async (params: ExportInteractionsParams) => {
	const response = await instance.post(
		`${InteractionsUrl}/export`,
		getExportBody(params),
		{
			responseType: 'blob',
		},
	);
	return {
		response,
	};
};

const InteractionsAPIRepository = {
	getList,
	getInteraction,
	assign,
	deleteEvaluations,
	skipEvaluation,
	getEvaluation,
	saveEvaluation,
	updateEvaluation,
	exportData,
};

export default InteractionsAPIRepository;
