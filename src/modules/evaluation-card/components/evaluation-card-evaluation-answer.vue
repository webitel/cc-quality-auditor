<template>
  <div class="evaluation-card-evaluation-answer">
    <div class="evaluation-card-evaluation-answer__header">
      <wt-icon
        v-if="criterion.yes?.critical"
        icon="violation--filled"
      />
      <p
        :class="{ 'evaluation-card-evaluation-answer__name--required': criterion.required }"
        class="evaluation-card-evaluation-answer__name typo-body-1-bold"
      >
        {{ criterion.text }}
      </p>
      <wt-icon-btn
        v-if="criterion.description"
        icon="rounded-info"
        @click="isDescriptionOpened = true"
      />
    </div>
    <div class="evaluation-card-evaluation-answer__value typo-body-1">
      <span>{{ value.text }}</span>
      <wt-chip
        v-if="value.chip"
        color="secondary"
      >
        <span class="evaluation-card-evaluation-answer__score">
          <wt-icon
            icon="star--filled"
            :color="IconColor.WARNING"
            size="sm"
          />
          <wt-icon
            v-if="value.chip.yes"
            icon="chat-message-status-sent"
            :color="IconColor.SUCCESS"
            size="sm"
          />
          <span v-else>{{ value.chip.score }}</span>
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
      :description="criterion.description"
      @close="isDescriptionOpened = false"
    />
  </div>
</template>

<script setup lang="ts">
import { FormatDateMode, IconColor } from '@webitel/ui-sdk/enums';
import { formatDate } from '@webitel/ui-sdk/utils';
import { computed, onMounted, ref, useTemplateRef } from 'vue';
import { useI18n } from 'vue-i18n';

import { CriterionType } from '../enums/CriterionType.enum';
import type { EvaluationCardCriterion } from '../types/evaluationCardCriterion';
import type { EvaluationCardEvaluationAnswer } from '../types/evaluationCardEvaluation';
import EvaluationCardCriterionDescriptionPopup from './evaluation-card-criterion-description-popup.vue';

const props = withDefaults(
	defineProps<{
		criterion: EvaluationCardCriterion;
		answer?: EvaluationCardEvaluationAnswer;
	}>(),
	{
		answer: () => ({}),
	},
);

const { t } = useI18n();

const isDescriptionOpened = ref(false);
const isCollapsed = ref(true);
const isLong = ref(false);
const commentRef = useTemplateRef<HTMLElement>('comment');

const value = computed(() => {
	const { score, optionId, yes, na } = props.answer;
	if (na)
		return {
			text: t('webitelUI.auditForm.allowNa.label'),
		};
	const criterionType = Object.values(CriterionType).find(
		(type) => props.criterion[type],
	);
	switch (criterionType) {
		case CriterionType.Score:
			return {
				text: score,
				chip: score != null && {
					score,
				},
			};
		case CriterionType.Choice: {
			const option = props.criterion.choice.options?.find(
				({ id }) => id === optionId,
			);
			return {
				text: option?.name,
				chip: option && {
					score: option.score,
				},
			};
		}
		case CriterionType.Yes:
			return {
				text: t(yes ? 'vocabulary.yes' : 'vocabulary.no'),
				chip: yes && {
					yes,
				},
			};
	}
});

onMounted(() => {
	isLong.value = commentRef.value?.scrollWidth > commentRef.value?.clientWidth;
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

.evaluation-card-evaluation-answer__value {
  justify-content: space-between;
}

.evaluation-card-evaluation-answer__name,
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
  color: var(--text-link-color);
  text-transform: uppercase;
}
</style>
