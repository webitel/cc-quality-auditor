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
import { InteractionStatus } from '@webitel/api-services/enums';

import {
	EvaluationsUrl,
	InteractionsUrl,
} from '../../interactions/api/InteractionsAPIRepository';
import { getSearchBody } from '../../interactions/scripts/getRequestBody';
import { toInteractionsListItem } from '../../interactions/scripts/toInteractionsListItem';
import type {
	GetInteractionsParams,
	InteractionResponseItem,
} from '../../interactions/types/interaction';

const instance = getDefaultInstance();

const getQueueCount = async () => {
	try {
		const response = await instance.get(`${EvaluationsUrl}/queue/count`);
		return Number(response.data.count);
	} catch (err) {
		throw applyTransform(err, [
			notify,
		]);
	}
};

const getMyQueue = async (params: GetInteractionsParams) => {
	const { filter, ...body } = getSearchBody({
		...params,
		interactionStatus: [
			InteractionStatus.Pending,
		],
	});
	try {
		const response = await instance.post(`${InteractionsUrl}/search`, {
			...body,
			filter: {
				...filter,
				created_at: params.createdAt && filter.created_at,
			},
		});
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

const EvaluationsAPIRepository = {
	getQueueCount,
	getMyQueue,
};

export default EvaluationsAPIRepository;
