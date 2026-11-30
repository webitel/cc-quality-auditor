<template>
  <wt-expansion-panel is-card>
    <template #title>
      {{ group.name }}
    </template>
    <template #actions>
      <wt-chip :color="ChipColor.SECONDARY">
        {{ answeredCount }}/{{ group.questions.length }}
      </wt-chip>
    </template>
    <div class="evaluation-card-criteria-group__criteria">
      <evaluation-card-criterion
        v-for="question of group.questions"
        :key="question.id"
        :question="question"
      />
    </div>
  </wt-expansion-panel>
</template>

<script setup lang="ts">
import { ChipColor } from '@webitel/ui-sdk/enums';
import type { AuditFormGroupItem } from '@webitel/ui-sdk/src/modules/AuditForm/scripts/criteriaTree';
import { storeToRefs } from 'pinia';
import { computed } from 'vue';

import { useEvaluationCardStore } from '../stores/evaluationCardStore';
import EvaluationCardCriterion from './evaluation-card-criterion.vue';

const { group } = defineProps<{
	group: AuditFormGroupItem;
}>();

const { scorecard, answers } = storeToRefs(useEvaluationCardStore());

const answeredCount = computed(
	() =>
		group.questions.filter(
			(question) =>
				answers.value[scorecard.value.questions.indexOf(question)]?.score !=
				null,
		).length,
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
