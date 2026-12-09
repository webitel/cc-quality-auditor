import { createTableStore } from '@webitel/ui-datalist';

import EvaluationsAPIRepository from '../../api/EvaluationsAPIRepository';
import { EvaluationsNamespace } from '../namespace';
import { headers } from './_internals/headers';

export const useMyQueueDatalistStore = createTableStore(
	`${EvaluationsNamespace}/my-queue`,
	{
		apiModule: {
			getList: EvaluationsAPIRepository.getMyQueue,
		},
		headers,
	},
);
