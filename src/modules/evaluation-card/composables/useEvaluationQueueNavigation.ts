import { useClose } from '@webitel/ui-sdk/composables';
import { useRoute, useRouter } from 'vue-router';

import { InteractionChannel } from '../../interactions/enums/InteractionChannel.enum';
import { useEvaluationCardStore } from '../stores/evaluationCardStore';

export const useEvaluationQueueNavigation = () => {
	const route = useRoute();
	const router = useRouter();
	const evaluationCardStore = useEvaluationCardStore();
	const { close } = useClose(route.meta.UiSection as string);

	const openQueueInteraction = async (position: number) => {
		const {
			items: [item],
		} = await evaluationCardStore.getQueuePage(position);
		if (!item) return close();
		const { type, id } = item;
		return router.push({
			name: route.name,
			params: {
				type: InteractionChannel[type],
				id,
			},
			query: {
				...route.query,
				queue: position,
			},
		});
	};

	return {
		openQueueInteraction,
	};
};
