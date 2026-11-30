<template>
  <div
    :class="{ 'evaluation-card-criterion--answered': isAnswered }"
    class="evaluation-card-criterion"
  >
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
      <wt-icon-btn
        v-tooltip="$t('evaluationCard.addComment')"
        :disabled="!isAnswered"
        icon="add-comment"
        @click="isCommentOpened = true"
      />
      <wt-icon-btn
        v-tooltip="$t('evaluationCard.clearSection')"
        :disabled="!isAnswered"
        icon="clear"
        @click="clearAnswer"
      />
      <wt-icon-btn
        v-if="question.description"
        icon="rounded-info"
        @click="isDescriptionOpened = true"
      />
    </div>
    <component
      :is="AnswerComponents[question.type]"
      v-model:answer="answers[index]"
      :question="question"
      mode="read"
    />
    <wt-textarea
      v-if="isCommentShown"
      v-model:model-value="answer.comment"
      class="evaluation-card-criterion__comment"
      :label="isCommentRequired && $t('reusable.comment')"
      :placeholder="$t('evaluationCard.writeComment')"
      :required="isCommentRequired"
      autoresize
    />
    <evaluation-card-criterion-description-popup
      v-if="isDescriptionOpened"
      :description="question.description"
      @close="isDescriptionOpened = false"
    />
  </div>
</template>

<script setup lang="ts">
import { EngineAuditQuestionType } from '@webitel/api-services/gen/models';
import AuditFormQuestionOptions from '@webitel/ui-sdk/src/modules/AuditForm/components/form-questions/options/audit-form-question-options.vue';
import AuditFormQuestionScore from '@webitel/ui-sdk/src/modules/AuditForm/components/form-questions/score/audit-form-question-score.vue';
import AuditFormQuestionYes from '@webitel/ui-sdk/src/modules/AuditForm/components/form-questions/yes/audit-form-question-yes.vue';
import { storeToRefs } from 'pinia';
import { computed, ref } from 'vue';

import { useEvaluationCardStore } from '../stores/evaluationCardStore';
import type { EvaluationCardCriterion } from '../types/evaluationCardCriterion';
import EvaluationCardCriterionDescriptionPopup from './evaluation-card-criterion-description-popup.vue';

const { question } = defineProps<{
	question: EvaluationCardCriterion;
}>();

const { scorecard, answers } = storeToRefs(useEvaluationCardStore());

const index = scorecard.value.questions.indexOf(question);

const answer = computed(() => answers.value[index]);

const isCommentOpened = ref(false);
const isDescriptionOpened = ref(false);

const AnswerComponents = {
	[EngineAuditQuestionType.QuestionScore]: AuditFormQuestionScore,
	[EngineAuditQuestionType.QuestionOption]: AuditFormQuestionOptions,
	[EngineAuditQuestionType.QuestionYes]: AuditFormQuestionYes,
};

const isRequired = computed(
	() =>
		question.required && question.type !== EngineAuditQuestionType.QuestionYes,
);

const isAnswered = computed(() => answer.value?.score != null);

const isCommentRequired = computed(() => {
	const score = answer.value?.score;
	switch (question.type) {
		case EngineAuditQuestionType.QuestionScore:
			return (
				question.requireComment &&
				score != null &&
				score <= question.commentThreshold
			);
		case EngineAuditQuestionType.QuestionOption:
			return !!question.options.find((option) => option.score === score)
				?.requireComment;
		default:
			return question.requireComment && score === 1;
	}
});

const isCommentShown = computed(
	() =>
		isCommentOpened.value || isCommentRequired.value || !!answer.value?.comment,
);

const clearAnswer = () => {
	answers.value[index] = {};
	isCommentOpened.value = false;
};
</script>

<style scoped>
.evaluation-card-criterion {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
  padding: var(--spacing-sm);
  border-radius: var(--border-radius);
  box-shadow: var(--elevation-1);
}

.evaluation-card-criterion__comment :deep(.wt-textarea__textarea) {
  min-height: auto;
}

.evaluation-card-criterion--answered {
  background: var(--p-comment-internal-foreground);
}

.evaluation-card-criterion__header {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
}

.evaluation-card-criterion__name {
  flex: 1;
}

.evaluation-card-criterion__name--required:after {
  content: '*';
  color: var(--error-color);
}
</style>
