<template>
  <div class="evaluation-card-evaluation-answers">
    <template
      v-for="item of items"
      :key="item.id"
    >
      <wt-expansion-panel
        v-if="isGroupItem(item)"
        is-card
      >
        <template #title>
          {{ item.name }}
        </template>
        <div class="evaluation-card-evaluation-answers__group">
          <evaluation-card-evaluation-answer
            v-for="question of item.questions"
            :key="question.id"
            :question="question"
          />
        </div>
      </wt-expansion-panel>
      <evaluation-card-evaluation-answer
        v-else
        :question="item"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import {
	isGroupItem,
	toTree,
} from '@webitel/ui-sdk/src/modules/AuditForm/scripts/criteriaTree';
import { storeToRefs } from 'pinia';
import { computed } from 'vue';

import { useEvaluationCardStore } from '../stores/evaluationCardStore';
import EvaluationCardEvaluationAnswer from './evaluation-card-evaluation-answer.vue';

const { evaluation } = storeToRefs(useEvaluationCardStore());

const items = computed(() =>
	toTree(evaluation.value.criteriaGroups ?? [], evaluation.value.questions),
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
