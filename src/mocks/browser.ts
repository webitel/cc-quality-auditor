import { setupWorker } from 'msw/browser';

import { chatThreadsHandlers } from '../modules/evaluation-card/api/mock/handlers';
import { interactionsHandlers } from '../modules/interactions/api/mock/handlers';

export const worker = setupWorker(
	...interactionsHandlers,
	...chatThreadsHandlers,
);
