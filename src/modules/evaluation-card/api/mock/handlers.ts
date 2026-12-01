import { HttpResponse, http } from 'msw';

import { chatThreadsMock } from './chatThreadsMock';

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
