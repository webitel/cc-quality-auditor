import { getDefaultInstance } from '@webitel/api-services/api/defaults';
import {
	applyTransform,
	notify,
	snakeToCamel,
} from '@webitel/api-services/api/transformers';
import type { MessageModel } from '@webitel/ui-chats/v2';

const instance = getDefaultInstance();

const getThreadMessages = async (parentId: string, cursorId?: string) => {
	try {
		const response = await instance.get(`/v1/${parentId}/messages`, {
			params: {
				'cursor.id': cursorId,
			},
		});
		return applyTransform<{
			items?: MessageModel[];
			nextCursor?: {
				id: string;
			};
		}>(response.data, [
			snakeToCamel(),
		]);
	} catch (err) {
		throw applyTransform(err, [
			notify,
		]);
	}
};

export default {
	getThreadMessages,
};
