import { getDefaultInstance } from '@webitel/api-services/api/defaults';
import {
	applyTransform,
	notify,
	snakeToCamel,
} from '@webitel/api-services/api/transformers';
import type { MessageModel, ThreadModel } from '@webitel/ui-chats/v2';

const instance = getDefaultInstance();

const getThread = async (id: string) => {
	try {
		const response = await instance.get(`/v1/threads/${id}`);
		return applyTransform(response.data, [
			snakeToCamel(),
		]) as ThreadModel;
	} catch (err) {
		throw applyTransform(err, [
			notify,
		]);
	}
};

const getThreadMessages = async (threadId: string, cursorId?: string) => {
	try {
		const response = await instance.get(`/v1/${threadId}/messages`, {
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
	getThread,
	getThreadMessages,
};
