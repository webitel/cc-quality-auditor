<template>
  <evaluations-table
    :table-store="tableStore"
    :empty-text="$t('evaluations.noEvaluationsYet')"
    @refresh="emit('refresh')"
  >
    <template #column-filter="scope">
      <rated-by-me-column-filter v-bind="scope" />
    </template>
  </evaluations-table>
</template>

<script setup lang="ts">
import { useRatedByMeDatalistStore } from '../stores';
import EvaluationsTable from './evaluations-table.vue';
import RatedByMeColumnFilter from './rated-by-me-column-filter.vue';

defineOptions({
	components: {
		EvaluationsTable,
		RatedByMeColumnFilter,
	},
});

const emit = defineEmits<{
	refresh: [];
}>();

const tableStore = useRatedByMeDatalistStore();

const { initialize } = tableStore;

initialize();
</script>
