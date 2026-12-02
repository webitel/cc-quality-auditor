import { HttpResponse, http, passthrough } from 'msw';

import { paginateItems } from '../../../../mocks/utils';
import { scorecardsMock } from './scorecardsMock';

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
