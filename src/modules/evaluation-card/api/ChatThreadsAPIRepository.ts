import { getDefaultInstance } from '@webitel/api-services/api/defaults';
import {
	applyTransform,
	notify,
	snakeToCamel,
} from '@webitel/api-services/api/transformers';
import type { WebitelImApiGatewayV1SearchMessageHistoryResponse } from '@webitel/api-services/gen/models';

const instance = getDefaultInstance();

const getThreadMessages = async (parentId: string, cursorId?: string) => {
	try {
		const response = await instance.get(`/v1/${parentId}/messages`, {
			params: {
				'cursor.id': cursorId,
			},
		});
		return applyTransform<WebitelImApiGatewayV1SearchMessageHistoryResponse>(
			response.data,
			[
				snakeToCamel(),
			],
		);
	} catch (err) {
		throw applyTransform(err, [
			notify,
		]);
	}
};

export default {
	getThreadMessages,
};
