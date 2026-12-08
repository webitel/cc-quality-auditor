import { InteractionStatus } from '@webitel/api-services/enums';
import { HttpResponse, http } from 'msw';

import {
	EvaluationsUrl,
	InteractionsUrl,
} from '../../../interactions/api/InteractionsAPIRepository';
import { interactionsMock } from '../../../interactions/api/mock/interactionsMock';

const EmptyMockStatus = {
	'empty-queue': InteractionStatus.Pending,
	'empty-rated': InteractionStatus.Completed,
} as const;

const getEmptyMockStatus = () =>
	EmptyMockStatus[
		new URLSearchParams(window.location.search).get(
			'mock',
		) as keyof typeof EmptyMockStatus
	];

export const evaluationsHandlers = [
	http.get(`${import.meta.env.VITE_API_URL}${EvaluationsUrl}/queue/count`, () =>
		HttpResponse.json({
			count:
				getEmptyMockStatus() === InteractionStatus.Pending
					? '0'
					: String(
							interactionsMock.filter(
								({ status }) => status === InteractionStatus.Pending,
							).length,
						),
		}),
	),
	http.post(
		`${import.meta.env.VITE_API_URL}${InteractionsUrl}/search`,
		async ({ request }) => {
			const emptyStatus = getEmptyMockStatus();
			if (!emptyStatus) return;
			const { filter } = (await request.clone().json()) as {
				filter?: {
					status?: string[];
				};
			};
			if (!filter?.status?.includes(emptyStatus)) return;
			return HttpResponse.json({
				next: false,
				items: [],
			});
		},
	),
];
