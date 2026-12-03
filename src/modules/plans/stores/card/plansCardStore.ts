import { createCardStore } from '@webitel/ui-datalist/card';

import PlansAPIRepository from '../../api/PlansAPIRepository';
import type { Plan } from '../../types/plan';
import { planSchema } from '../../validations/plan.validations';
import { PlansNamespace } from '../namespace';

export const usePlansCardStore = createCardStore<Plan>({
	namespace: `${PlansNamespace}/card`,
	apiModule: PlansAPIRepository,
	standardValidationSchema: planSchema,
});
