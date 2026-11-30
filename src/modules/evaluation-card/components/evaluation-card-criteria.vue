<template>
  <div class="evaluation-card-criteria">
    <template
      v-for="item of items"
      :key="item.id"
    >
      <evaluation-card-criteria-group
        v-if="isGroupItem(item)"
        :group="item"
      />
      <evaluation-card-criterion
        v-else
        :question="item"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import type {
	AuditFormGroupModel,
	AuditFormQuestionModel,
} from '@webitel/ui-sdk/src/modules/AuditForm/scripts/criteriaTree';
import {
	isGroupItem,
	toTree,
} from '@webitel/ui-sdk/src/modules/AuditForm/scripts/criteriaTree';
import { computed } from 'vue';

import EvaluationCardCriteriaGroup from './evaluation-card-criteria-group.vue';
import EvaluationCardCriterion from './evaluation-card-criterion.vue';

const { questions, groups } = defineProps<{
	questions: AuditFormQuestionModel[];
	groups: AuditFormGroupModel[];
}>();

const items = computed(() => toTree(groups, questions));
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
