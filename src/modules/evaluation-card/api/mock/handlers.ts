import { HttpResponse, http } from 'msw';

import { paginateItems } from '../../../../mocks/utils';
import { chatThreadsMock } from './chatThreadsMock';
import { scorecardsMock } from './scorecardsMock';

const findChatThread = (id: string) =>
	chatThreadsMock.find(({ thread }) => thread.id === id);

export const chatThreadsHandlers = [
	http.get(`${import.meta.env.VITE_API_URL}/v1/threads/:id`, ({ params }) => {
		const chatThread = findChatThread(String(params.id));
		if (!chatThread) {
			return new HttpResponse(null, {
				status: 404,
			});
		}
		return HttpResponse.json(chatThread.thread);
	}),
	http.get(
		`${import.meta.env.VITE_API_URL}/v1/:threadId/messages`,
		({ params, request }) => {
			const chatThread = findChatThread(String(params.threadId));
			if (!chatThread) {
				return new HttpResponse(null, {
					status: 404,
				});
			}

			const searchParams = new URL(request.url).searchParams;
			const cursorId = searchParams.get('cursor.id');
			const size = Number(searchParams.get('size')) || 20;

			const messages = chatThread.messages.toReversed();
			const start = cursorId
				? messages.findIndex(({ id }) => id === cursorId) + 1
				: 0;
			const items = messages.slice(start, start + size);
			const hasMore = start + size < messages.length;

			return HttpResponse.json({
				items,
				next_cursor: hasMore
					? {
							id: items.at(-1)?.id,
						}
					: undefined,
			});
		},
	),
];

export const scorecardsHandlers = [
	http.get(
		`${import.meta.env.VITE_API_URL}/v1/audit/scorecards`,
		({ request }) => {
			const params = new URL(request.url).searchParams;
			const enabled = params.get('enabled');
			const types = params.getAll('types');
			const query = params.get('q')?.replaceAll('*', '').toLowerCase() ?? '';

			const { items, next } = paginateItems(
				scorecardsMock.filter(
					(scorecard) =>
						(enabled == null || String(scorecard.enabled) === enabled) &&
						(!types.length ||
							scorecard.types.some((type) => types.includes(type))) &&
						scorecard.name.toLowerCase().includes(query),
				),
				{
					page: Number(params.get('page') ?? 1),
					size: Number(params.get('size') ?? 10),
				},
			);

			return HttpResponse.json({
				items,
				next,
			});
		},
	),
	http.get(
		`${import.meta.env.VITE_API_URL}/v1/audit/scorecards/:id`,
		({ params }) => {
			const scorecard = scorecardsMock.find(({ id }) => id === params.id);
			return scorecard
				? HttpResponse.json(scorecard)
				: new HttpResponse(null, {
						status: 404,
					});
		},
	),
];
