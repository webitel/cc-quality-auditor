<template>
  <section class="evaluations-table table-section">
    <div class="table-section__table-wrapper">
      <wt-loader v-show="isLoading" />

      <wt-table
        v-show="!isLoading"
        :data="dataList"
        :headers="shownHeaders"
        :selectable="false"
        :grid-actions="false"
        sortable
        @sort="updateSort"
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
import { useTableEmpty } from '@webitel/ui-sdk/src/modules/TableComponentModule/composables/useTableEmpty';
import { storeToRefs } from 'pinia';
import { computed } from 'vue';

const props = defineProps<{
	tableStore: ReturnType<ReturnType<typeof createTableStore>>;
	emptyText: string;
}>();

const {
	dataList,
	error,
	isLoading,
	page,
	size,
	next,
	shownHeaders,
	filtersManager,
} = storeToRefs(props.tableStore);

const { updatePage, updateSize, updateSort } = props.tableStore;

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
