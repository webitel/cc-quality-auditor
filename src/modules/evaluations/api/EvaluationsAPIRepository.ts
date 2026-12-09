import { getDefaultInstance } from '@webitel/api-services/api/defaults';
import { applyTransform, notify } from '@webitel/api-services/api/transformers';

import { EvaluationsUrl } from '../../interactions/api/InteractionsAPIRepository';

const instance = getDefaultInstance();

const getQueueCount = async () => {
	try {
		const response = await instance.get(`${EvaluationsUrl}/queue/count`);
		return Number(response.data.count);
	} catch (err) {
		throw applyTransform(err, [
			notify,
		]);
	}
};

const EvaluationsAPIRepository = {
	getQueueCount,
};

export default EvaluationsAPIRepository;
