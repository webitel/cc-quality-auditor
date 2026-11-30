<template>
  <div class="evaluation-card-criterion">
    <div class="evaluation-card-criterion__header">
      <wt-icon
        v-if="question.criticalViolation"
        icon="violation--filled"
        size="md"
      />
      <p
        :class="{ 'evaluation-card-criterion__name--required': isRequired }"
        class="evaluation-card-criterion__name"
      >
        {{ question.question }}
      </p>
    </div>
    <component
      :is="AnswerComponents[question.type]"
      v-model:answer="answers[index]"
      :question="question"
      mode="read"
    />
  </div>
</template>

<script setup lang="ts">
import type { EngineQuestion } from '@webitel/api-services/gen/models';
import { EngineAuditQuestionType } from '@webitel/api-services/gen/models';
import AuditFormQuestionOptions from '@webitel/ui-sdk/src/modules/AuditForm/components/form-questions/options/audit-form-question-options.vue';
import AuditFormQuestionScore from '@webitel/ui-sdk/src/modules/AuditForm/components/form-questions/score/audit-form-question-score.vue';
import AuditFormQuestionYes from '@webitel/ui-sdk/src/modules/AuditForm/components/form-questions/yes/audit-form-question-yes.vue';
import { storeToRefs } from 'pinia';
import { computed } from 'vue';

import { useEvaluationCardStore } from '../stores/evaluationCardStore';

const { question } = defineProps<{
	question: EngineQuestion;
}>();

const { scorecard, answers } = storeToRefs(useEvaluationCardStore());

const index = scorecard.value.questions.indexOf(question);

const AnswerComponents = {
	[EngineAuditQuestionType.QuestionScore]: AuditFormQuestionScore,
	[EngineAuditQuestionType.QuestionOption]: AuditFormQuestionOptions,
	[EngineAuditQuestionType.QuestionYes]: AuditFormQuestionYes,
};

const isRequired = computed(
	() =>
		question.required && question.type !== EngineAuditQuestionType.QuestionYes,
);
</script>

<style scoped>
.evaluation-card-criterion {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.evaluation-card-criterion__header {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
}

.evaluation-card-criterion__name--required:after {
  content: '*';
  color: var(--error-color);
}
</style>
