<template>
  <evaluations-table
    :table-store="tableStore"
    :empty-text="$t('evaluations.queueEmpty')"
  >
    <template #column-filter="scope">
      <my-queue-column-filter v-bind="scope" />
    </template>
  </evaluations-table>
</template>

<script setup lang="ts">
import { useMyQueueDatalistStore } from '../stores';
import EvaluationsTable from './evaluations-table.vue';
import MyQueueColumnFilter from './my-queue-column-filter.vue';

defineOptions({
	components: {
		EvaluationsTable,
		MyQueueColumnFilter,
	},
});

const tableStore = useMyQueueDatalistStore();

const { initialize } = tableStore;

initialize();
</script>
