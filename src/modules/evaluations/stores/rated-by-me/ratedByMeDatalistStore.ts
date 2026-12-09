import { createTableStore } from '@webitel/ui-datalist';

import EvaluationsAPIRepository from '../../api/EvaluationsAPIRepository';
import { EvaluationsNamespace } from '../namespace';
import { headers } from './_internals/headers';

export const useRatedByMeDatalistStore = createTableStore(
	`${EvaluationsNamespace}/rated-by-me`,
	{
		apiModule: {
			getList: EvaluationsAPIRepository.getRatedByMe,
		},
		headers,
	},
);
