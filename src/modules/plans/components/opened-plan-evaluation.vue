<template>
  <div class="opened-plan-evaluation">
    <slot name="tabs" />
    <section class="opened-card-input-grid">
      <div class="opened-plan-evaluation__column">
        <wt-single-select
          :disabled="disableUserInput"
          v-model:model-value="modelValue.scorecard"
          :label="$t('scorecards.scorecards', 1)"
          :search-method="searchScorecards"
          :regle-validation="validationFields?.scorecard"
          :show-clear="false"
          required
        />
        <wt-checkbox
          :disabled="disableUserInput"
          v-model:selected="modelValue.allowChangeScorecard"
          :label="$t('plans.evaluation.allowChangeScorecard')"
        />
      </div>
      <div
        v-tooltip="
          !isCallSelected && $t('plans.evaluation.transcriptionCallsOnly')
        "
        class="opened-plan-evaluation__transcribe"
      >
        <wt-switcher
          v-model:model-value="modelValue.transcribeCalls"
          :label="$t('plans.evaluation.transcribeCalls')"
          :disabled="disableUserInput || !isCallSelected"
        />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { AuditFormsAPI } from '@webitel/api-services/api';
import { ChannelType } from '@webitel/api-services/enums';
import type { SearchAuditFormParams } from '@webitel/api-services/gen/models';
import type { CardValidationFields } from '@webitel/ui-datalist/card';
import { computed } from 'vue';

import { useUserAccessControl } from '../../../app/composables/useUserAccessControl';
import type { Plan } from '../types/plan';

const modelValue = defineModel<Plan>({
	required: true,
});

defineProps<{
	validationFields?: CardValidationFields<Plan>;
}>();

const { disableUserInput } = useUserAccessControl();

const searchScorecards = (params: SearchAuditFormParams) =>
	AuditFormsAPI.getLookup({
		...params,
		enabled: true,
	});

const isCallSelected = computed(() =>
	modelValue.value.interactionTypes?.includes(ChannelType.Call),
);
</script>

<style lang="scss" scoped>
.opened-plan-evaluation {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.opened-plan-evaluation__column {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.opened-plan-evaluation__transcribe {
  align-self: start;
  padding-top: var(--spacing-lg);
}
</style>
