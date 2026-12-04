import { FilterOption } from '@webitel/ui-datalist/filters';

export const getConditionFieldLocale = (field: FilterOption) =>
	field === FilterOption.TalkDuration
		? 'vocabulary.duration'
		: `webitelUI.filters.${field}`;
