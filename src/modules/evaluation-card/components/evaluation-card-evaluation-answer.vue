<template>
  <div class="evaluation-card-evaluation-answer">
    <div class="evaluation-card-evaluation-answer__header">
      <wt-icon
        v-if="question.criticalViolation"
        icon="violation--filled"
      />
      <p
        :class="{ 'evaluation-card-evaluation-answer__name--required': question.required }"
        class="evaluation-card-evaluation-answer__name typo-body-1-bold"
      >
        {{ question.question }}
      </p>
      <wt-icon-btn
        v-if="question.description"
        icon="rounded-info"
        @click="isDescriptionOpened = true"
      />
    </div>
    <div class="evaluation-card-evaluation-answer__value typo-body-1">
      <span class="evaluation-card-evaluation-answer__text">{{ answerText }}</span>
      <wt-chip
        v-if="hasScore"
        color="secondary"
      >
        <span class="evaluation-card-evaluation-answer__score">
          <wt-icon
            icon="star--filled"
            :color="IconColor.WARNING"
            size="sm"
          />
          <wt-icon
            v-if="isYes"
            icon="chat-message-status-sent"
            :color="IconColor.SUCCESS"
            size="sm"
          />
          <template v-else>{{ answer.score }}</template>
        </span>
      </wt-chip>
    </div>
    <p
      v-if="answer.updatedBy"
      class="typo-caption"
    >
      {{ t('evaluationCard.result.editedBy') }} {{ answer.updatedBy.name }}
      {{ formatDate(answer.updatedAt, FormatDateMode.DATETIME) }}
    </p>
    <div
      v-if="answer.comment"
      class="evaluation-card-evaluation-answer__comment typo-body-2"
    >
      <p
        ref="comment"
        :class="{ 'evaluation-card-evaluation-answer__comment-text--collapsed': isCollapsed }"
        class="evaluation-card-evaluation-answer__comment-text"
      >
        {{ answer.comment }}
      </p>
      <button
        v-if="isLong"
        class="evaluation-card-evaluation-answer__toggle typo-body-2"
        type="button"
        @click="isCollapsed = !isCollapsed"
      >
        {{ isCollapsed ? t('reusable.more') : t('evaluationCard.result.less') }}
      </button>
    </div>
    <evaluation-card-criterion-description-popup
      v-if="isDescriptionOpened"
      :description="question.description"
      @close="isDescriptionOpened = false"
    />
  </div>
</template>

<script setup lang="ts">
import { EngineAuditQuestionType } from '@webitel/api-services/gen/models';
import { FormatDateMode, IconColor } from '@webitel/ui-sdk/enums';
import type { AuditFormQuestionModel } from '@webitel/ui-sdk/src/modules/AuditForm/scripts/criteriaTree';
import { formatDate } from '@webitel/ui-sdk/utils';
import { storeToRefs } from 'pinia';
import { computed, onMounted, ref, useTemplateRef } from 'vue';
import { useI18n } from 'vue-i18n';

import { useEvaluationCardStore } from '../stores/evaluationCardStore';
import EvaluationCardCriterionDescriptionPopup from './evaluation-card-criterion-description-popup.vue';

const { question } = defineProps<{
	question: AuditFormQuestionModel;
}>();

const { t } = useI18n();

const { evaluation } = storeToRefs(useEvaluationCardStore());
const answer =
	evaluation.value.answers[evaluation.value.questions.indexOf(question)] ?? {};

const isDescriptionOpened = ref(false);
const isCollapsed = ref(true);
const isLong = ref(false);
const commentRef = useTemplateRef<HTMLElement>('comment');

const isNotApplicable = computed(() => String(answer.score) === 'na');
const isYes = computed(
	() => question.type === EngineAuditQuestionType.QuestionYes,
);

const hasScore = computed(() =>
	isYes.value ? !!answer.score : answer.score != null && !isNotApplicable.value,
);

const answerText = computed(() => {
	if (isNotApplicable.value) return t('webitelUI.auditForm.allowNa.label');
	if (isYes.value) return t(answer.score ? 'vocabulary.yes' : 'vocabulary.no');
	if (question.type === EngineAuditQuestionType.QuestionOption) {
		return question.options?.find(({ score }) => score === answer.score)?.name;
	}
	return answer.score;
});

onMounted(() => {
	isLong.value =
		!!commentRef.value &&
		commentRef.value.scrollWidth > commentRef.value.clientWidth;
});
</script>

<style scoped>
.evaluation-card-evaluation-answer {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2xs);
  padding: var(--spacing-xs) 0;
}

.evaluation-card-evaluation-answer__header,
.evaluation-card-evaluation-answer__value,
.evaluation-card-evaluation-answer__comment {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
}

.evaluation-card-evaluation-answer__name,
.evaluation-card-evaluation-answer__text,
.evaluation-card-evaluation-answer__comment-text {
  flex: 1;
}

.evaluation-card-evaluation-answer__score {
  display: flex;
  align-items: center;
  gap: var(--spacing-2xs);
}

.evaluation-card-evaluation-answer__name--required:after {
  content: '*';
  color: var(--error-color);
}

.evaluation-card-evaluation-answer__comment-text--collapsed {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.evaluation-card-evaluation-answer__toggle {
  align-self: flex-start;
  color: var(--text-link-color);
  text-transform: uppercase;
}
</style>
