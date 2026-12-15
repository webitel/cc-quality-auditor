<template>
  <div class="evaluation-card-evaluation-answers">
    <template
      v-for="{ criterion, group } of evaluation.items"
      :key="criterion?.id ?? group?.id"
    >
      <wt-expansion-panel
        v-if="group"
        is-card
      >
        <template #title>
          {{ group.name }}
        </template>
        <div class="evaluation-card-evaluation-answers__group">
          <evaluation-card-evaluation-answer
            v-for="groupCriterion of group.criteria"
            :key="groupCriterion.id"
            :criterion="groupCriterion"
            :answer="answers[groupCriterion.id]"
          />
        </div>
      </wt-expansion-panel>
      <evaluation-card-evaluation-answer
        v-else
        :criterion="criterion"
        :answer="answers[criterion.id]"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { computed } from 'vue';

import { useEvaluationCardStore } from '../stores/evaluationCardStore';
import EvaluationCardEvaluationAnswer from './evaluation-card-evaluation-answer.vue';

const { evaluation } = storeToRefs(useEvaluationCardStore());

const answers = computed(() =>
	Object.fromEntries(
		evaluation.value.answers.map((answer) => [
			answer.criterionId,
			answer,
		]),
	),
);
</script>

<style scoped>
.evaluation-card-evaluation-answers {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.evaluation-card-evaluation-answers__group {
  padding: 0 var(--spacing-xs);
}
</style>
