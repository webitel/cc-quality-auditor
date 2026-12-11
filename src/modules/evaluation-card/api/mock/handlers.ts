import { HttpResponse, http, passthrough } from 'msw';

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
		`${import.meta.env.VITE_API_URL}/call_center/audit/forms`,
		({ request }) => {
			const params = new URL(request.url).searchParams;
			const teamIds = params.getAll('team_id');
			if (!teamIds.length) return passthrough();

			const enabled = params.get('enabled');
			const query = params.get('q')?.replaceAll('*', '').toLowerCase() ?? '';

			const { items, next } = paginateItems(
				scorecardsMock.filter(
					(scorecard) =>
						scorecard.teams.some(({ id }) => teamIds.includes(id)) &&
						(enabled == null || String(scorecard.enabled) === enabled) &&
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
		`${import.meta.env.VITE_API_URL}/call_center/audit/forms/:id`,
		({ params }) => {
			const scorecard = scorecardsMock.find(({ id }) => id === params.id);
			return scorecard ? HttpResponse.json(scorecard) : passthrough();
		},
	),
];
