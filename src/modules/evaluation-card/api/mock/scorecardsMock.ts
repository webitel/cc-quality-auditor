import { ChannelType } from '@webitel/api-services/enums';

import { InteractionType } from '../../../interactions/enums/InteractionType.enum';

export const scorecardsMock = [
	{
		id: '0',
		name: 'Scorecard 1',
		enabled: true,
		editable: true,
		types: [
			InteractionType[ChannelType.Call],
		],
	},
	{
		id: '1',
		name: 'Scorecard 2',
		enabled: true,
		editable: true,
		types: [
			InteractionType[ChannelType.Call],
			InteractionType[ChannelType.Chat],
		],
	},
	{
		id: '2',
		name: 'Scorecard 3',
		enabled: true,
		editable: true,
		types: [
			InteractionType[ChannelType.Chat],
		],
	},
	{
		id: '3',
		name: 'Scorecard 4',
		enabled: false,
		editable: true,
		types: [
			InteractionType[ChannelType.Call],
		],
	},
];
