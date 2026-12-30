<template>
  <wt-expansion-panel is-card>
    <template #title>
      {{ group.name }}
    </template>
    <template #actions>
      <wt-chip :color="ChipColor.SECONDARY">
        {{ answeredCount }}/{{ group.criteria.length }}
      </wt-chip>
    </template>
    <div class="evaluation-card-criteria-group__criteria">
      <evaluation-card-criterion
        v-for="criterion of group.criteria"
        :key="criterion.id"
        :criterion="criterion"
      />
    </div>
  </wt-expansion-panel>
</template>

<script setup lang="ts">
import type { WebitelAuditV1Item } from '@webitel/api-services/gen/models';
import { ChipColor } from '@webitel/ui-sdk/enums';
import { storeToRefs } from 'pinia';
import { computed } from 'vue';

import { useEvaluationCardStore } from '../stores/evaluationCardStore';
import EvaluationCardCriterion from './evaluation-card-criterion.vue';

const { group } = defineProps<{
	group: WebitelAuditV1Item['group'];
}>();

const evaluationCardStore = useEvaluationCardStore();
const { answers } = storeToRefs(evaluationCardStore);

const answeredCount = computed(
	() => group.criteria.filter(({ id }) => answers.value[id]).length,
);
</script>

<style scoped>
.evaluation-card-criteria-group__criteria {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  padding: var(--spacing-xs);
}
</style>
