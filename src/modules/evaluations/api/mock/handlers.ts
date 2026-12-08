import { InteractionStatus } from '@webitel/api-services/enums';
import { HttpResponse, http } from 'msw';

import {
	EvaluationsUrl,
	InteractionsUrl,
} from '../../../interactions/api/InteractionsAPIRepository';
import { interactionsMock } from '../../../interactions/api/mock/interactionsMock';

const isEmptyQueue = () =>
	new URLSearchParams(window.location.search).get('mock') === 'empty-queue';

export const evaluationsHandlers = [
	http.get(`${import.meta.env.VITE_API_URL}${EvaluationsUrl}/queue/count`, () =>
		HttpResponse.json({
			count: isEmptyQueue()
				? '0'
				: String(
						interactionsMock.filter(
							({ status }) => status === InteractionStatus.Pending,
						).length,
					),
		}),
	),
	http.post(`${import.meta.env.VITE_API_URL}${InteractionsUrl}/search`, () => {
		if (!isEmptyQueue()) return;
		return HttpResponse.json({
			next: false,
			items: [],
		});
	}),
];
