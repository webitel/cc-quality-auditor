import { createTableStore } from '@webitel/ui-datalist';

import PlansAPIRepository from '../../api/PlansAPIRepository';
import { PlansNamespace } from '../namespace';
import { headers } from './_internals/headers';

export const usePlansDatalistStore = createTableStore(
	`${PlansNamespace}/datalist`,
	{
		apiModule: PlansAPIRepository,
		headers,
	},
);
