<template>
  <section class="evaluations-my-queue table-section">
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
          {{ t(`interactions.interactionTypes.${item.interactionType}`) }}
        </template>
        <template #dueDate="{ item }">
          <span
            class="evaluations-my-queue__due-date"
            :class="{ 'evaluations-my-queue__due-date--overdue': item.isOverdue }"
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
import { useTableEmpty } from '@webitel/ui-sdk/src/modules/TableComponentModule/composables/useTableEmpty';
import { storeToRefs } from 'pinia';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

import { useMyQueueDatalistStore } from '../stores';

const { t } = useI18n();

const tableStore = useMyQueueDatalistStore();

const {
	dataList,
	error,
	isLoading,
	page,
	size,
	next,
	shownHeaders,
	filtersManager,
} = storeToRefs(tableStore);

const { initialize, updatePage, updateSize, updateSort } = tableStore;

initialize();

const { image: imageEmpty, text: textEmpty } = useTableEmpty(
	{
		dataList,
		error,
		filters: computed(() => filtersManager.value.getAllValues()),
		isLoading,
	},
	computed(() => ({
		text: {
			empty: t('evaluations.queueEmpty'),
		},
	})),
);
</script>

<style lang="scss" scoped>
.evaluations-my-queue {
  &__due-date--overdue {
    color: var(--error-color);
  }
}
</style>
