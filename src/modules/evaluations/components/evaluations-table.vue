<template>
  <section class="evaluations-table table-section">
    <header class="table-title">
      <h3 class="table-title__title" />
      <wt-action-bar
        :include="[
          IconAction.REFRESH,
          IconAction.FILTERS,
          IconAction.COLUMNS,
        ]"
        @click:refresh="refresh"
      >
        <template #filters>
          <filters-actions-menu
            :filters-manager="filtersManager"
            :filter-options="filtersOptions"
            @filter:reset-all="resetFilters"
          />
        </template>
        <template #search-bar>
          <dynamic-filter-search
            :filters-manager="filtersManager"
            :is-filters-restoring="isFiltersRestoring"
            :search-mode="searchMode"
            :search-mode-options="searchModeOptions"
            @filter:add="addFilter"
            @filter:update="updateFilter"
            @filter:delete="deleteFilter"
            @update:search-mode="updateSearchMode"
          />
        </template>
        <template #columns>
          <wt-table-column-select
            :headers="headers"
            @change="updateShownHeaders"
          />
        </template>
      </wt-action-bar>
    </header>

    <div class="table-section__table-wrapper">
      <wt-loader v-show="isLoading" />

      <wt-table
        v-show="!isLoading"
        :data="dataList"
        :headers="shownHeaders"
        :selectable="false"
        :grid-actions="false"
        sortable
        resizable-columns
        reorderable-columns
        @sort="updateSort"
        @column-resize="columnResize"
        @column-reorder="columnReorder"
      >
        <template #interactionType="{ item }">
          {{ $t(`interactions.interactionTypes.${item.interactionType}`) }}
        </template>
        <template #dueDate="{ item }">
          <span
            class="evaluations-table__due-date"
            :class="{ 'evaluations-table__due-date--overdue': item.isOverdue }"
          >
            {{ item.dueDate }}
          </span>
        </template>
        <template #column-filter="scope">
          <slot
            name="column-filter"
            v-bind="scope"
          />
        </template>
        <template #empty>
          <wt-empty
            :image="imageEmpty"
            :text="textEmpty"
          />
        </template>
      </wt-table>

      <wt-pagination
        v-show="dataList.length"
        :next="next"
        :prev="page > 1"
        :size="size"
        debounce
        @change="updateSize"
        @next="updatePage(page + 1)"
        @prev="updatePage(page - 1)"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import type { createTableStore } from '@webitel/ui-datalist';
import {
	DynamicFilterSearchComponent as DynamicFilterSearch,
	FiltersActionsMenuComponent as FiltersActionsMenu,
} from '@webitel/ui-datalist/filters';
import { IconAction } from '@webitel/ui-sdk/enums';
import { useTableEmpty } from '@webitel/ui-sdk/src/modules/TableComponentModule/composables/useTableEmpty';
import { storeToRefs } from 'pinia';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

import { SearchMode } from '../../interactions/enums/SearchMode.enum';
import { filtersOptions } from '../configs/filtersOptions';

defineOptions({
	components: {
		DynamicFilterSearch,
		FiltersActionsMenu,
	},
});

const props = defineProps<{
	tableStore: ReturnType<ReturnType<typeof createTableStore>>;
	emptyText: string;
}>();

const emit = defineEmits<{
	refresh: [];
}>();

const { t } = useI18n();

const {
	dataList,
	error,
	isLoading,
	page,
	size,
	next,
	headers,
	shownHeaders,
	filtersManager,
	isFiltersRestoring,
	searchMode,
} = storeToRefs(props.tableStore);

const {
	loadDataList,
	updatePage,
	updateSize,
	updateSort,
	updateShownHeaders,
	columnResize,
	columnReorder,
	addFilter,
	updateFilter,
	deleteFilter,
	updateSearchMode,
} = props.tableStore;

const searchModeOptions = computed(() =>
	Object.values(SearchMode).map((mode) => ({
		value: mode,
		text: t(`interactions.searchModes.${mode}`),
	})),
);

const resetFilters = () => {
	filtersManager.value.reset({
		exclude: Object.values(SearchMode),
	});
};

const refresh = () => {
	loadDataList();
	emit('refresh');
};

const { image: imageEmpty, text: textEmpty } = useTableEmpty(
	{
		dataList,
		error,
		filters: computed(() => filtersManager.value.getAllValues()),
		isLoading,
	},
	computed(() => ({
		text: {
			empty: props.emptyText,
		},
	})),
);
</script>

<style lang="scss" scoped>
.evaluations-table {
  &__due-date--overdue {
    color: var(--error-color);
  }
}
</style>
