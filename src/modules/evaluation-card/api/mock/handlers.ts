import { HttpResponse, http } from 'msw';

import { paginateItems } from '../../../../mocks/utils';
import { scorecardsMock } from './scorecardsMock';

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
