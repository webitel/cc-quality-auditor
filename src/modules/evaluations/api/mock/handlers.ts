import { InteractionStatus } from '@webitel/api-services/enums';
import { HttpResponse, http } from 'msw';

import { EvaluationsUrl } from '../../../interactions/api/InteractionsAPIRepository';
import { interactionsMock } from '../../../interactions/api/mock/interactionsMock';

export const evaluationsHandlers = [
	http.get(`${import.meta.env.VITE_API_URL}${EvaluationsUrl}/queue/count`, () =>
		HttpResponse.json({
			count: String(
				interactionsMock.filter(
					({ status }) => status === InteractionStatus.Pending,
				).length,
			),
		}),
	),
];
