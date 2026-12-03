import {
	getDefaultGetListResponse,
	getDefaultInstance,
} from '@webitel/api-services/api/defaults';
import {
	applyTransform,
	camelToSnake,
	merge,
	notify,
	snakeToCamel,
} from '@webitel/api-services/api/transformers';

import type { GetPlansParams, Plan, PlanListItem } from '../types/plan';

export const PlansUrl = '/v1/audit/plans';

const instance = getDefaultInstance();

const getList = async ({
	search,
	interactionType,
	scorecard,
	...params
}: GetPlansParams) => {
	try {
		const { data } = await instance.get(PlansUrl, {
			params: {
				...params,
				q: search,
				interaction_type: interactionType,
				scorecard_id: scorecard,
			},
		});
		const { items, next } = applyTransform(data, [
			snakeToCamel(),
			merge(getDefaultGetListResponse()),
		]);
		return {
			items: items as PlanListItem[],
			next,
		};
	} catch (err) {
		throw applyTransform(err, [
			notify,
		]);
	}
};

const patch = async ({
	id,
	changes,
}: {
	id: string;
	changes: Partial<PlanListItem>;
}) => {
	const body = applyTransform(changes, [
		camelToSnake(),
	]);
	try {
		const { data } = await instance.patch(`${PlansUrl}/${id}`, body);
		return applyTransform(data, [
			snakeToCamel(),
		]);
	} catch (err) {
		throw applyTransform(err, [
			notify,
		]);
	}
};

const deletePlan = async ({ id }: { id: string }) => {
	try {
		const response = await instance.delete(`${PlansUrl}/${id}`);
		return response.data;
	} catch (err) {
		throw applyTransform(err, [
			notify,
		]);
	}
};

const getPlan = async ({ itemId: id }: { itemId: string }) => {
	try {
		const { data } = await instance.get(`${PlansUrl}/${id}`);
		return applyTransform(data, [
			snakeToCamel(),
		]);
	} catch (err) {
		throw applyTransform(err, [
			notify,
		]);
	}
};

const addPlan = async ({ itemInstance }: { itemInstance: Plan }) => {
	const body = applyTransform(itemInstance, [
		camelToSnake(),
	]);
	try {
		const { data } = await instance.post(PlansUrl, body);
		return applyTransform(data, [
			snakeToCamel(),
		]);
	} catch (err) {
		throw applyTransform(err, [
			notify,
		]);
	}
};

const updatePlan = async ({
	itemInstance,
	itemId: id,
}: {
	itemInstance: Plan;
	itemId: string;
}) => {
	const body = applyTransform(itemInstance, [
		camelToSnake(),
	]);
	try {
		const { data } = await instance.put(`${PlansUrl}/${id}`, body);
		return applyTransform(data, [
			snakeToCamel(),
		]);
	} catch (err) {
		throw applyTransform(err, [
			notify,
		]);
	}
};

const PlansAPIRepository = {
	getList,
	get: getPlan,
	add: addPlan,
	update: updatePlan,
	patch,
	delete: deletePlan,
};

export default PlansAPIRepository;
