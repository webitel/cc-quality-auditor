import {
	createFilterConfig,
	type FilterConfigDefinition,
	FilterOption,
} from '@webitel/ui-datalist/filters';

export const filterConfigs = {
	[FilterOption.InteractionType]: createFilterConfig({
		name: FilterOption.InteractionType,
		showFilterName: true,
	}),
	[FilterOption.Scorecard]: createFilterConfig({
		name: FilterOption.Scorecard,
		showFilterName: true,
	}),
} satisfies Record<string, FilterConfigDefinition>;

export const filtersOptions: FilterConfigDefinition[] =
	Object.values(filterConfigs);
