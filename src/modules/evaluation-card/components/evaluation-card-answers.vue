<template>
  <div class="evaluation-card-answers">
    <evaluation-card-criteria :items="scorecard.items" />
    <wt-textarea
      v-model:model-value="comment"
      :label="t('reusable.comment')"
      autoresize
    />
    <div class="evaluation-card-answers__actions">
      <div v-tooltip="!isValid && t('evaluationCard.answerAllRequired')">
        <wt-button-select
          v-if="queue?.hasNext"
          :disabled="!isValid || !hasCreateAccess"
          :loading="isLoading"
          :options="[{ text: t('evaluationCard.queue.saveAndNext') }]"
          @click="save()"
          @click:option="save(true)"
        >
          {{ t('reusable.save') }}
        </wt-button-select>
        <wt-button
          v-else
          :disabled="!isValid || !hasCreateAccess"
          :loading="isLoading"
          @click="save()"
        >
          {{ t('reusable.save') }}
        </wt-button>
      </div>
      <wt-button
        :disabled="!hasAnswers"
        :color="ButtonColor.SECONDARY"
        @click="clearAnswers"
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
import { ButtonColor, WtObject } from '@webitel/ui-sdk/enums';
import { StatusCodes } from 'http-status-codes';
import { storeToRefs } from 'pinia';
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';

import { useUserAccessControl } from '../../../app/composables/useUserAccessControl';
import { useEvaluationQueueNavigation } from '../composables/useEvaluationQueueNavigation';
import { useEvaluationCardStore } from '../stores/evaluationCardStore';
import EvaluationCardCriteria from './evaluation-card-criteria.vue';
import EvaluationCardEvaluationExistsPopup from './evaluation-card-evaluation-exists-popup.vue';

const { t } = useI18n();

const evaluationCardStore = useEvaluationCardStore();
const { interaction, queue, scorecard, comment, hasAnswers, isValid } =
	storeToRefs(evaluationCardStore);
const { clearAnswers, refreshInteraction, saveEvaluation } =
	evaluationCardStore;
const { hasCreateAccess } = useUserAccessControl(WtObject.AuditRating);
const { openQueueInteraction } = useEvaluationQueueNavigation();

const isLoading = ref(false);
const isExistsPopupOpened = ref(false);

const closeExistsPopup = () => {
	isExistsPopupOpened.value = false;
	clearAnswers();
	refreshInteraction(interaction.value);
};

const save = async (next = false) => {
	try {
		isLoading.value = true;
		await saveEvaluation();
		if (next) openQueueInteraction(queue.value.position);
	} catch (err) {
		isExistsPopupOpened.value = err.status === StatusCodes.CONFLICT;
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
