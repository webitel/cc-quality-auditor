import { useRoute, useRouter } from 'vue-router';

import { InteractionChannel } from '../../interactions/enums/InteractionChannel.enum';
import type { InteractionKey } from '../../interactions/types/interaction';

export const useEvaluationQueueNavigation = () => {
	const route = useRoute();
	const router = useRouter();

	const openQueueInteraction = ({ type, id }: InteractionKey) =>
		router.push({
			name: route.name,
			params: {
				type: InteractionChannel[type],
				id,
			},
			query: route.query,
		});

	return {
		openQueueInteraction,
	};
};
