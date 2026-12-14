<template>
  <div class="evaluation-card-answers">
    <evaluation-card-criteria :items="scorecard.items" />
    <wt-textarea
      v-model:model-value="comment"
      :label="t('reusable.comment')"
      autoresize
    />
    <div class="evaluation-card-answers__actions">
      <div v-tooltip="!isValid && t('evaluationCard.save.answerAllRequired')">
        <wt-button-select
          v-if="queue?.hasNext"
          :disabled="!isValid || !hasSaveAccess"
          :loading="isLoading"
          :options="[{ text: t('evaluationCard.queue.saveAndNext') }]"
          @click="save()"
          @click:option="save(true)"
        >
          {{ t('reusable.save') }}
        </wt-button-select>
        <wt-button
          v-else
          :disabled="!isValid || !hasSaveAccess"
          :loading="isLoading"
          @click="save()"
        >
          {{ t('reusable.save') }}
        </wt-button>
      </div>
      <wt-button
        :disabled="!isEditing && !hasAnswers"
        color="secondary"
        @click="cancel"
      >
        {{ t('reusable.cancel') }}
      </wt-button>
    </div>
    <evaluation-card-evaluation-exists-popup
      v-if="isExistsPopupOpened"
      @close="closeExistsPopup"
    />
  </div>
</template>

<script setup lang="ts">
import { WtObject } from '@webitel/ui-sdk/enums';
import { storeToRefs } from 'pinia';
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import { useUserAccessControl } from '../../../app/composables/useUserAccessControl';
import { useEvaluationQueueNavigation } from '../composables/useEvaluationQueueNavigation';
import { requiresComment } from '../scripts/requiresComment';
import { useEvaluationCardStore } from '../stores/evaluationCardStore';
import EvaluationCardCriteria from './evaluation-card-criteria.vue';
import EvaluationCardEvaluationExistsPopup from './evaluation-card-evaluation-exists-popup.vue';

const { t } = useI18n();

const evaluationCardStore = useEvaluationCardStore();
const { queue, scorecard, answers, comment, hasAnswers, isEditing } =
	storeToRefs(evaluationCardStore);
const { hasCreateAccess, hasUpdateAccess } = useUserAccessControl(
	WtObject.AuditRating,
);

const hasSaveAccess = computed(() =>
	isEditing.value ? hasUpdateAccess.value : hasCreateAccess.value,
);

const cancel = () =>
	isEditing.value
		? evaluationCardStore.resetEditing()
		: evaluationCardStore.clearAnswers();
const { openQueueInteraction } = useEvaluationQueueNavigation();

const isValid = computed(() =>
	scorecard.value.items
		.flatMap(({ criterion, group }) => group?.criteria ?? criterion)
		.every((criterion) => {
			const answer = answers.value[criterion.id];
			if (!answer) return !criterion.required || !!criterion.yes;
			return !requiresComment(criterion, answer) || !!answer.comment;
		}),
);

const isLoading = ref(false);
const isExistsPopupOpened = ref(false);

const closeExistsPopup = () => {
	isExistsPopupOpened.value = false;
	evaluationCardStore.refreshInteraction(evaluationCardStore.interaction);
};

const save = async (next = false) => {
	try {
		isLoading.value = true;
		await evaluationCardStore.saveEvaluation();
		if (next) openQueueInteraction(queue.value.position);
	} catch (err) {
		isExistsPopupOpened.value = err.status === 409;
	} finally {
		isLoading.value = false;
	}
};
</script>

<style scoped>
.evaluation-card-answers {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--spacing-sm);
  min-height: 0;
}

.evaluation-card-answers__actions {
  display: flex;
  justify-content: center;
  gap: var(--spacing-xs);
}
</style>
