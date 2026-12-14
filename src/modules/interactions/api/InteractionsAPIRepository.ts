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

import {
	getEvaluationBody,
	getExportBody,
	getSearchBody,
} from '../scripts/getRequestBody';
import { toInteractionsListItem } from '../scripts/toInteractionsListItem';
import type {
	ExportInteractionsParams,
	GetInteractionsParams,
	InteractionKey,
	InteractionResponseItem,
	SaveEvaluationParams,
	UpdateEvaluationParams,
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

const getInteraction = async ({ type, id }: InteractionKey) => {
	try {
		const response = await instance.get(`${InteractionsUrl}/${type}/${id}`);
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
		const response = await instance.post(`${EvaluationsUrl}/skip`, {
			id,
			reason,
		});
		return response.data;
	} catch (err) {
		throw applyTransform(err, [
			notify,
		]);
	}
};

const saveEvaluation = async (evaluation: SaveEvaluationParams) => {
	try {
		const response = await instance.post(
			EvaluationsUrl,
			getEvaluationBody(evaluation),
		);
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
		const { evaluation } = applyTransform(response.data, [
			snakeToCamel(),
		]);
		return evaluation;
	} catch (err) {
		throw applyTransform(err, [
			notify,
		]);
	}
};

const updateEvaluation = async ({ id, ...params }: UpdateEvaluationParams) => {
	try {
		const response = await instance.put(
			`${EvaluationsUrl}/${id}`,
			getEvaluationBody(params),
		);
		const { evaluation } = applyTransform(response.data, [
			snakeToCamel(),
		]);
		return evaluation;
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
