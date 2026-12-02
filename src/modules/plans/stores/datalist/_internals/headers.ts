import type { DatalistTableHeader } from '@webitel/ui-datalist';
import { FilterOption } from '@webitel/ui-datalist/filters';
import { SortSymbols } from '@webitel/ui-sdk/src/scripts/sortQueryAdapters';

import { filterConfigs } from '../../../configs/filtersOptions';

export const headers: DatalistTableHeader[] = [
	{
		value: 'name',
		locale: 'reusable.name',
		show: true,
		field: 'name',
		sort: SortSymbols.NONE,
	},
	{
		value: 'description',
		locale: 'vocabulary.description',
		show: true,
		field: 'description',
		sort: SortSymbols.NONE,
	},
	{
		value: 'interactionType',
		locale: 'objects.interactionType.interactionType',
		show: true,
		field: 'interaction_types',
		sort: SortSymbols.NONE,
		filter: filterConfigs[FilterOption.InteractionType],
	},
	{
		value: 'scorecard',
		locale: [
			'scorecards.scorecards',
			1,
		],
		show: true,
		field: 'scorecard',
		sort: SortSymbols.NONE,
		filter: filterConfigs[FilterOption.Scorecard],
	},
	{
		value: 'evaluators',
		locale: 'plans.evaluators',
		show: true,
		field: 'evaluators',
		sort: SortSymbols.NONE,
	},
	{
		value: 'open',
		locale: 'reusable.open',
		show: true,
		field: 'open',
		sort: SortSymbols.NONE,
	},
	{
		value: 'overdue',
		locale: 'plans.overdue',
		show: true,
		field: 'overdue',
		sort: SortSymbols.NONE,
	},
	{
		value: 'state',
		locale: 'reusable.state',
		width: '100px',
		show: true,
		field: 'enabled',
	},
	{
		value: 'priority',
		locale: [
			'vocabulary.priority',
			1,
		],
		show: false,
		field: 'priority',
		sort: SortSymbols.NONE,
	},
	{
		value: 'createdAt',
		locale: 'reusable.createdAt',
		show: false,
		field: 'created_at',
		sort: SortSymbols.NONE,
	},
	{
		value: 'createdBy',
		locale: 'reusable.createdBy',
		show: false,
		field: 'created_by',
		sort: SortSymbols.NONE,
	},
	{
		value: 'modifiedAt',
		locale: 'reusable.modifiedAt',
		show: false,
		field: 'updated_at',
		sort: SortSymbols.NONE,
	},
	{
		value: 'modifiedBy',
		locale: 'reusable.modifiedBy',
		show: false,
		field: 'updated_by',
		sort: SortSymbols.NONE,
	},
];
