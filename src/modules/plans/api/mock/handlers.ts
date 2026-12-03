import { HttpResponse, http } from 'msw';

import { isOneOf, paginateItems, sortItems } from '../../../../mocks/utils';
import { PlansUrl } from '../PlansAPIRepository';
import { plansMock } from './plansMock';

const PlansEndpoint = `${import.meta.env.VITE_API_URL}${PlansUrl}`;

const includesText = (text?: string, query?: string) =>
	!query || !!text?.toLowerCase().includes(query.toLowerCase());

export const plansHandlers = [
	http.get(PlansEndpoint, ({ request }) => {
		const params = new URL(request.url).searchParams;
		const interactionTypes = params.getAll('interaction_type');
		const scorecardIds = params.getAll('scorecard_id');

		const filtered = plansMock.filter(
			(item) =>
				includesText(item.name, params.get('q') ?? undefined) &&
				(!interactionTypes.length ||
					item.interaction_types.some((type) =>
						interactionTypes.includes(type),
					)) &&
				isOneOf(item.scorecard?.id, scorecardIds),
		);

		const { items, next } = paginateItems(
			sortItems(filtered, params.get('sort')),
			{
				page: Number(params.get('page') ?? 1),
				size: Number(params.get('size') ?? 10),
			},
		);

		return HttpResponse.json({
			items,
			next,
		});
	}),
	http.patch(`${PlansEndpoint}/:id`, async ({ params, request }) => {
		const item = plansMock.find(({ id }) => id === params.id);
		if (!item)
			return new HttpResponse(null, {
				status: 404,
			});
		const changes = (await request.json()) as {
			enabled?: boolean;
			remove_pending?: boolean;
		};
		if (changes.enabled !== undefined) item.enabled = changes.enabled;
		if (changes.remove_pending) {
			item.open = 0;
			item.overdue = 0;
		}
		return HttpResponse.json(item);
	}),
	http.get(`${PlansEndpoint}/:id`, ({ params }) => {
		const item = plansMock.find(({ id }) => id === params.id);
		if (!item)
			return new HttpResponse(null, {
				status: 404,
			});
		return HttpResponse.json(item);
	}),
	http.post(PlansEndpoint, async ({ request }) => {
		const body = (await request.json()) as Partial<(typeof plansMock)[number]>;
		const [template] = plansMock;
		const item = {
			...template,
			description: undefined,
			...body,
			id: String(Math.max(...plansMock.map(({ id }) => Number(id))) + 1),
			evaluators: [],
			open: 0,
			overdue: 0,
			has_completed: false,
			created_at: String(Date.now()),
			updated_at: String(Date.now()),
		};
		plansMock.unshift(item);
		return HttpResponse.json(item);
	}),
	http.put(`${PlansEndpoint}/:id`, async ({ params, request }) => {
		const item = plansMock.find(({ id }) => id === params.id);
		if (!item)
			return new HttpResponse(null, {
				status: 404,
			});
		const { remove_pending: removePending, ...changes } =
			(await request.json()) as Partial<(typeof plansMock)[number]> & {
				remove_pending?: boolean;
			};
		Object.assign(item, changes, {
			updated_at: String(Date.now()),
		});
		if (removePending) {
			item.open = 0;
			item.overdue = 0;
		}
		return HttpResponse.json(item);
	}),
	http.delete(`${PlansEndpoint}/:id`, ({ params }) => {
		const index = plansMock.findIndex(({ id }) => id === params.id);
		if (index === -1)
			return new HttpResponse(null, {
				status: 404,
			});
		if (plansMock[index].has_completed)
			return new HttpResponse(null, {
				status: 400,
			});
		plansMock.splice(index, 1);
		return HttpResponse.json({});
	}),
];
