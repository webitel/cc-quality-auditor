<template>
  <div class="evaluation-card-criteria">
    <evaluation-card-criterion
      v-for="(question, index) of questions"
      :key="index"
      v-model:answer="answers[index]"
      :question="question"
    />
  </div>
</template>

<script setup lang="ts">
import type { EngineQuestion } from '@webitel/api-services/gen/models';
import { storeToRefs } from 'pinia';

import { useEvaluationCardStore } from '../stores/evaluationCardStore';
import EvaluationCardCriterion from './evaluation-card-criterion.vue';

defineProps<{
	questions: EngineQuestion[];
}>();

const { answers } = storeToRefs(useEvaluationCardStore());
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
