import { InteractionStatus } from '@webitel/api-services/enums';
import { FilterOption } from '@webitel/ui-datalist/filters';
import { AuditorSections } from '@webitel/ui-sdk/enums';

import { InteractionsNamespace } from '../../interactions/stores/namespace';

export const getInteractionsLink = (overdue = false) => ({
	name: AuditorSections.Interactions,
	query: {
		[`${InteractionsNamespace}/datalist/filters`]: JSON.stringify({
			[`${FilterOption.InteractionStatus}_val`]: [
				InteractionStatus.Pending,
			],
			...(overdue && {
				[`${FilterOption.DueDate}_val`]: {
					to: Date.now(),
				},
			}),
		}),
	},
});
