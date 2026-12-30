<template>
  <div
    :class="{ 'evaluation-card-criterion--answered': answer }"
    class="evaluation-card-criterion"
  >
    <div class="evaluation-card-criterion__header">
      <wt-icon
        v-if="criterion.yes?.critical"
        icon="violation--filled"
        size="md"
      />
      <p
        :class="{ 'evaluation-card-criterion__name--required': isRequired }"
        class="evaluation-card-criterion__name"
      >
        {{ criterion.text }}
      </p>
      <wt-icon-btn
        v-tooltip="$t('evaluationCard.addComment')"
        :disabled="!answer"
        icon="add-comment"
        @click="isCommentOpened = true"
      />
      <wt-icon-btn
        v-tooltip="$t('evaluationCard.clearSection')"
        :disabled="!answer"
        icon="clear"
        @click="clearAnswer"
      />
      <wt-icon-btn
        v-if="criterion.description"
        icon="rounded-info"
        @click="isDescriptionOpened = true"
      />
    </div>
    <component
      :is="answerComponent"
      :answer="auditFormAnswer"
      :question="auditFormQuestion"
      mode="read"
      @update:answer="updateAnswer"
    />
    <wt-textarea
      v-if="isCommentShown"
      :model-value="answer.comment"
      class="evaluation-card-criterion__comment"
      :label="isCommentRequired && $t('reusable.comment')"
      :placeholder="$t('evaluationCard.writeComment')"
      :required="isCommentRequired"
      autoresize
      @update:model-value="updateComment"
    />
    <evaluation-card-criterion-description-popup
      v-if="isDescriptionOpened"
      :description="criterion.description"
      @close="isDescriptionOpened = false"
    />
  </div>
</template>

<script setup lang="ts">
import type { WebitelAuditV1Criterion } from '@webitel/api-services/gen/models';
import AuditFormQuestionOptions from '@webitel/ui-sdk/src/modules/AuditForm/components/form-questions/options/audit-form-question-options.vue';
import AuditFormQuestionScore from '@webitel/ui-sdk/src/modules/AuditForm/components/form-questions/score/audit-form-question-score.vue';
import AuditFormQuestionYes from '@webitel/ui-sdk/src/modules/AuditForm/components/form-questions/yes/audit-form-question-yes.vue';
import { storeToRefs } from 'pinia';
import { computed, ref } from 'vue';

import { CriterionType } from '../enums/CriterionType.enum';
import { useEvaluationCardStore } from '../stores/evaluationCardStore';
import EvaluationCardCriterionDescriptionPopup from './evaluation-card-criterion-description-popup.vue';

const { criterion } = defineProps<{
	criterion: WebitelAuditV1Criterion;
}>();

const evaluationCardStore = useEvaluationCardStore();
const { answers } = storeToRefs(evaluationCardStore);

const answer = computed(() => answers.value[criterion.id]);

const isCommentOpened = ref(false);
const isDescriptionOpened = ref(false);

const AnswerComponents = {
	[CriterionType.Score]: AuditFormQuestionScore,
	[CriterionType.Choice]: AuditFormQuestionOptions,
	[CriterionType.Yes]: AuditFormQuestionYes,
};

const isRequired = computed(
	() => !!(criterion.score ?? criterion.choice)?.required,
);

const criterionType = computed(() =>
	Object.values(CriterionType).find((type) => criterion[type]),
);

const answerComponent = computed(() => AnswerComponents[criterionType.value]);

const auditFormQuestion = computed(() => ({
	min: criterion.score?.scale?.first,
	max: criterion.score?.scale?.last,
	options: criterion.choice?.options,
	allowNa: criterion.allowNa,
	criticalViolation: criterion.yes?.critical,
}));

const toFormScore = () => {
	const { na, yes, optionId, score } = answer.value;
	if (na) return 'na';
	switch (criterionType.value) {
		case CriterionType.Score:
			return score;
		case CriterionType.Choice:
			return optionId;
		case CriterionType.Yes:
			return yes ? 1 : 0;
	}
};

const toAnswer = (score: number | string) => {
	if (score === 'na')
		return {
			na: true,
		};
	switch (criterionType.value) {
		case CriterionType.Score:
			return {
				score: Number(score),
			};
		case CriterionType.Choice:
			return {
				optionId: String(score),
			};
		case CriterionType.Yes:
			return {
				yes: score === 1,
			};
	}
};

const auditFormAnswer = computed(
	() =>
		answer.value && {
			score: toFormScore(),
		},
);

const updateAnswer = ({ score }) => {
	answers.value[criterion.id] = {
		...toAnswer(score),
		comment: answer.value?.comment,
	};
};

const updateComment = (comment: string) => {
	answers.value[criterion.id] = {
		...answer.value,
		comment,
	};
};

const isCommentRequired = computed(() => {
	const { score, optionId, yes } = answer.value ?? {};
	switch (criterionType.value) {
		case CriterionType.Score:
			return (
				criterion.score.commentThreshold != null &&
				score != null &&
				score <= criterion.score.commentThreshold
			);
		case CriterionType.Choice:
			return !!criterion.choice.options?.find(({ id }) => id === optionId)
				?.commentRequired;
		case CriterionType.Yes:
			return yes && (criterion.yes.commentRequired || criterion.yes.critical);
	}
});

const isCommentShown = computed(
	() =>
		isCommentOpened.value || isCommentRequired.value || !!answer.value?.comment,
);

const clearAnswer = () => {
	delete answers.value[criterion.id];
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
