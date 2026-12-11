<template>
  <div class="evaluation-card-criteria">
    <template
      v-for="{ criterion, group } of items"
      :key="criterion?.id ?? group?.id"
    >
      <evaluation-card-criteria-group
        v-if="group"
        :group="group"
      />
      <evaluation-card-criterion
        v-else
        :criterion="criterion"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import type { EvaluationCardScorecardItem } from '../types/evaluationCardScorecard';
import EvaluationCardCriteriaGroup from './evaluation-card-criteria-group.vue';
import EvaluationCardCriterion from './evaluation-card-criterion.vue';

const { items } = defineProps<{
	items: EvaluationCardScorecardItem[];
}>();
</script>

<style scoped>
.evaluation-card-criteria {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--spacing-sm);
  min-height: 0;
  overflow: auto;
}
</style>
