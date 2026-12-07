import { setupWorker } from 'msw/browser';

import { evaluationsHandlers } from '../modules/evaluations/api/mock/handlers';
import { interactionsHandlers } from '../modules/interactions/api/mock/handlers';

export const worker = setupWorker(
	...interactionsHandlers,
	...evaluationsHandlers,
);
