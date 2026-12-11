<template>
  <section class="evaluation-card-scorecard">
    <header class="evaluation-card-scorecard__header">
      <h2 class="typo-body-1-bold">
        {{ t('evaluationCard.evaluation') }}
      </h2>
      <evaluation-card-queue-navigation v-if="interaction?.queue" />
    </header>
    <template v-if="interaction">
      <opened-evaluation-unavailable
        v-if="isUnavailable"
        :interaction="interaction"
        @assign="isAssignPopupOpened = true"
      />
      <evaluation-card-answers v-else-if="isEditing" />
      <evaluation-card-evaluation v-else-if="isCompleted" />
      <evaluation-card-form v-else />
      <interactions-assign-popup
        v-if="isAssignPopupOpened"
        :interactions="[interaction]"
        @close="isAssignPopupOpened = false"
        @assigned="handleAssigned"
      />
    </template>
  </section>
</template>

<script setup lang="ts">
import { InteractionStatus } from '@webitel/api-services/enums';
import { storeToRefs } from 'pinia';
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import InteractionsAssignPopup from '../../interactions/components/interactions-assign-popup.vue';
import { useUserinfoStore } from '../../userinfo/userInfoStore';
import { useEvaluationCardStore } from '../stores/evaluationCardStore';
import EvaluationCardAnswers from './evaluation-card-answers.vue';
import EvaluationCardEvaluation from './evaluation-card-evaluation.vue';
import EvaluationCardForm from './evaluation-card-form.vue';
import EvaluationCardQueueNavigation from './evaluation-card-queue-navigation.vue';
import OpenedEvaluationUnavailable from './opened-evaluation-unavailable.vue';

const { t } = useI18n();

const evaluationCardStore = useEvaluationCardStore();
const { interaction, isEditing } = storeToRefs(evaluationCardStore);
const { userId } = storeToRefs(useUserinfoStore());

const isAssignPopupOpened = ref(false);

const isUnavailable = computed(() => {
	const { status, evaluation } = interaction.value ?? {};
	return (
		status === InteractionStatus.Skipped ||
		(status === InteractionStatus.Pending &&
			!!evaluation?.assignee &&
			evaluation.assignee.id !== userId.value)
	);
});

const isCompleted = computed(
	() => interaction.value?.status === InteractionStatus.Completed,
);

const handleAssigned = () => {
	isAssignPopupOpened.value = false;
	if (interaction.value) {
		evaluationCardStore.refreshInteraction(interaction.value);
	}
};
</script>

<style scoped>
.evaluation-card-scorecard {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.evaluation-card-scorecard__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-xs);
}
</style>
