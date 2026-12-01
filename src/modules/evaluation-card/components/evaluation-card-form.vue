<template>
  <section class="evaluation-card-form">
    <wt-single-select
      :model-value="nextScorecard ?? scorecard"
      :label="t('scorecards.scorecards', 1)"
      :search-method="loadScorecards"
      :disabled="isScorecardLocked"
      :show-clear="false"
      @update:model-value="changeScorecard"
    />
    <wt-empty
      v-if="!scorecard"
      :image="darkMode ? EvaluationUnavailableDark : EvaluationUnavailableLight"
      :text="t('evaluationCard.selectScorecard')"
    />
    <template v-else>
      <evaluation-card-criteria
        :questions="scorecard.questions"
        :groups="scorecard.criteriaGroups"
      />
      <wt-textarea
        v-model:model-value="comment"
        :label="t('reusable.comment')"
        autoresize
      />
      <div class="evaluation-card-form__actions">
        <div v-tooltip="!isValid && t('evaluationCard.save.answerAllRequired')">
          <wt-button
            :disabled="!isValid"
            :loading="isLoading"
            @click="save"
          >
            {{ t('reusable.save') }}
          </wt-button>
        </div>
        <wt-button
          :disabled="!hasAnswers"
          color="secondary"
          @click="clear"
        >
          {{ t('reusable.cancel') }}
        </wt-button>
      </div>
    </template>
    <evaluation-card-change-scorecard-popup
      v-if="nextScorecard"
      @change="setScorecard(nextScorecard)"
      @close="nextScorecard = null"
    />
    <evaluation-card-evaluation-exists-popup
      v-if="isExistsPopupOpened"
      @close="isExistsPopupOpened = false"
    />
  </section>
</template>

<script setup lang="ts">
import { AuditFormsAPI } from '@webitel/api-services/api';
import { EngineAuditQuestionType } from '@webitel/api-services/gen/models';
import { storeToRefs } from 'pinia';
import { computed, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import { useAppearanceStore } from '../../appearance/stores/appearanceStore';
import EvaluationUnavailableDark from '../assets/evaluation-unavailable-dark.svg';
import EvaluationUnavailableLight from '../assets/evaluation-unavailable-light.svg';
import { requiresComment } from '../scripts/requiresComment';
import { useEvaluationCardStore } from '../stores/evaluationCardStore';
import type { EvaluationCardScorecard } from '../types/evaluationCardScorecard';
import EvaluationCardChangeScorecardPopup from './evaluation-card-change-scorecard-popup.vue';
import EvaluationCardCriteria from './evaluation-card-criteria.vue';
import EvaluationCardEvaluationExistsPopup from './evaluation-card-evaluation-exists-popup.vue';

const { t } = useI18n();

const evaluationCardStore = useEvaluationCardStore();
const { interaction, scorecard, answers, comment } =
	storeToRefs(evaluationCardStore);
const { darkMode } = storeToRefs(useAppearanceStore());

const isScorecardLocked = computed(
	() => interaction.value?.evaluation?.scorecard?.allowChange === false,
);

const loadScorecards = (
	params: Parameters<typeof AuditFormsAPI.getLookup>[0],
) =>
	AuditFormsAPI.getLookup({
		...params,
		fields: [
			'id',
			'name',
			'questions',
			'criteria_groups',
		],
		enabled: true,
		active: true,
		teamId: [
			interaction.value?.team?.id,
		],
	});

const selectInitialScorecard = async () => {
	if (interaction.value?.evaluation?.scorecard) {
		scorecard.value = await AuditFormsAPI.get({
			itemId: interaction.value.evaluation.scorecard.id,
		});
	} else {
		const { items } = await loadScorecards({
			size: 2,
		});
		if (items.length === 1) {
			scorecard.value = items[0];
		}
	}
};

const nextScorecard = ref<EvaluationCardScorecard | null>(null);

const setScorecard = (value: EvaluationCardScorecard) => {
	scorecard.value = value;
	answers.value = [];
	comment.value = '';
	nextScorecard.value = null;
};

const changeScorecard = (value: EvaluationCardScorecard) => {
	if (answers.value.some((answer) => answer?.score != null)) {
		nextScorecard.value = value;
	} else {
		setScorecard(value);
	}
};

const isValid = computed(() =>
	scorecard.value.questions.every((question, index) => {
		const { score, comment } = answers.value[index] ?? {};
		const isAnswerMissing =
			question.required &&
			question.type !== EngineAuditQuestionType.QuestionYes &&
			score == null;
		const isCommentMissing = requiresComment(question, score) && !comment;
		return !isAnswerMissing && !isCommentMissing;
	}),
);

const hasAnswers = computed(() =>
	answers.value.some((answer) => answer?.score != null),
);

const clear = () => {
	answers.value = [];
	comment.value = '';
};

const isLoading = ref(false);
const isExistsPopupOpened = ref(false);

const save = async () => {
	try {
		isLoading.value = true;
		await evaluationCardStore.saveEvaluation();
	} catch (err) {
		isExistsPopupOpened.value = err.status === 409;
	} finally {
		isLoading.value = false;
	}
};

onMounted(selectInitialScorecard);
</script>

<style scoped>
.evaluation-card-form {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.evaluation-card-form__actions {
  display: flex;
  justify-content: center;
  gap: var(--spacing-xs);
}
</style>
