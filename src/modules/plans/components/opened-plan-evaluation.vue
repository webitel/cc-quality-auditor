<template>
  <div class="opened-plan-evaluation">
    <slot name="tabs" />
    <section class="opened-card-input-grid">
      <div class="opened-plan-evaluation__column">
        <wt-single-select
          v-model:model-value="modelValue.scorecard"
          :label="$t('scorecards.scorecards', 1)"
          :search-method="searchScorecards"
          :regle-validation="validationFields?.scorecard"
          :show-clear="false"
          required
        />
        <wt-checkbox
          v-model:selected="modelValue.allowChangeScorecard"
          :label="$t('plans.evaluation.allowChangeScorecard')"
        />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { AuditFormsAPI } from '@webitel/api-services/api';
import type { SearchAuditFormParams } from '@webitel/api-services/gen/models';
import type { CardValidationFields } from '@webitel/ui-datalist/card';

import type { Plan } from '../types/plan';

const modelValue = defineModel<Plan>({
	required: true,
});

defineProps<{
	validationFields?: CardValidationFields<Plan>;
}>();

const searchScorecards = (params: SearchAuditFormParams) =>
	AuditFormsAPI.getLookup({
		...params,
		enabled: true,
	});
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
</style>
