import { useRoute, useRouter } from 'vue-router';

import { InteractionChannel } from '../../interactions/enums/InteractionChannel.enum';
import { useEvaluationCardStore } from '../stores/evaluationCardStore';

export const useEvaluationQueueNavigation = () => {
	const route = useRoute();
	const router = useRouter();
	const evaluationCardStore = useEvaluationCardStore();

	const openQueueInteraction = async (position: number) => {
		const {
			items: [{ type, id }],
		} = await evaluationCardStore.getQueuePage(position);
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
