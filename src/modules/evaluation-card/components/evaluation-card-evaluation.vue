<template>
  <section
    v-if="evaluation"
    class="evaluation-card-evaluation"
  >
    <evaluation-card-evaluation-summary />
    <evaluation-card-evaluation-info />
    <evaluation-card-evaluation-answers class="evaluation-card-evaluation__answers" />
    <div class="evaluation-card-evaluation__actions">
      <wt-button
        :disabled="!hasUpdateAccess"
        color="secondary"
        @click="evaluationCardStore.startEditingEvaluation"
      >
        {{ t('reusable.edit') }}
      </wt-button>
      <wt-button
        :disabled="!hasDeleteAccess"
        color="error"
        @click="
          askDeleteConfirmation({
            deleted: [evaluation],
            callback: deleteEvaluation,
          })
        "
      >
        {{ t('reusable.delete') }}
      </wt-button>
    </div>
    <delete-confirmation-popup
      :shown="isDeleteConfirmationPopup"
      :callback="deleteCallback"
      :delete-count="deleteCount"
      @close="closeDelete"
    />
  </section>
</template>

<script setup lang="ts">
import { useClose } from '@webitel/ui-sdk/composables';
import { WtObject } from '@webitel/ui-sdk/enums';
import DeleteConfirmationPopup from '@webitel/ui-sdk/src/modules/DeleteConfirmationPopup/components/delete-confirmation-popup.vue';
import { useDeleteConfirmationPopup } from '@webitel/ui-sdk/src/modules/DeleteConfirmationPopup/composables/useDeleteConfirmationPopup';
import { storeToRefs } from 'pinia';
import { onMounted } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute } from 'vue-router';

import { useUserAccessControl } from '../../../app/composables/useUserAccessControl';
import { useEvaluationCardStore } from '../stores/evaluationCardStore';
import EvaluationCardEvaluationAnswers from './evaluation-card-evaluation-answers.vue';
import EvaluationCardEvaluationInfo from './evaluation-card-evaluation-info.vue';
import EvaluationCardEvaluationSummary from './evaluation-card-evaluation-summary.vue';

const { t } = useI18n();
const route = useRoute();
const { close } = useClose(route.meta.UiSection as string);

const evaluationCardStore = useEvaluationCardStore();
const { evaluation } = storeToRefs(evaluationCardStore);
const { hasUpdateAccess, hasDeleteAccess } = useUserAccessControl(
	WtObject.AuditRating,
);

const {
	isVisible: isDeleteConfirmationPopup,
	deleteCount,
	deleteCallback,
	askDeleteConfirmation,
	closeDelete,
} = useDeleteConfirmationPopup();

onMounted(() => {
	if (!evaluation.value) evaluationCardStore.loadEvaluation();
});

const deleteEvaluation = async () => {
	await evaluationCardStore.deleteEvaluation();
	close();
};
</script>

<style scoped>
.evaluation-card-evaluation {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--spacing-sm);
  min-height: 0;
}

.evaluation-card-evaluation__answers {
  flex: 1 1 0;
  min-height: 0;
  overflow: auto;
}

.evaluation-card-evaluation__actions {
  display: flex;
  justify-content: center;
  gap: var(--spacing-xs);
}
</style>
