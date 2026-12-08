<template>
  <evaluations-table
    :table-store="tableStore"
    :empty-text="$t('evaluations.queueEmpty')"
  />
</template>

<script setup lang="ts">
import { useMyQueueDatalistStore } from '../stores';
import EvaluationsTable from './evaluations-table.vue';

defineOptions({
	components: {
		EvaluationsTable,
	},
});

const tableStore = useMyQueueDatalistStore();

const { initialize } = tableStore;

initialize();
</script>
