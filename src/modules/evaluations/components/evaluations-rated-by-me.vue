<template>
  <evaluations-table
    :table-store="tableStore"
    :empty-text="$t('evaluations.noEvaluationsYet')"
  />
</template>

<script setup lang="ts">
import { useRatedByMeDatalistStore } from '../stores';
import EvaluationsTable from './evaluations-table.vue';

defineOptions({
	components: {
		EvaluationsTable,
	},
});

const tableStore = useRatedByMeDatalistStore();

const { initialize } = tableStore;

initialize();
</script>
