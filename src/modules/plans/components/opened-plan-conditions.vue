<template>
  <section class="opened-plan-conditions table-section">
    <header class="opened-plan-conditions__header">
      <slot name="tabs" />
      <div class="table-title__actions-wrap">
        <wt-action-bar
          :include="[IconAction.ADD, IconAction.REFRESH, IconAction.DELETE]"
          :disabled:add="disableUserInput"
          :disabled:delete="disableUserInput || !selected.length"
          @click:add="openPopup()"
          @click:refresh="refresh"
          @click:delete="deleteConditions(selected)"
        />
      </div>
    </header>

    <div class="table-section__table-wrapper">
      <wt-empty
        v-show="!conditions.length"
        :image="imageEmpty"
        :text="t('plans.conditions.noConditions')"
      />
      <plan-conditions-table
        v-show="conditions.length"
        v-model:selected="selected"
        :conditions="conditions"
        @delete="deleteConditions"
        @edit="openPopup"
      />
    </div>
    <plan-condition-popup
      v-if="isPopupOpened"
      :condition="editedCondition"
      :used-fields="usedFields"
      @close="isPopupOpened = false"
      @save="saveCondition"
    />
  </section>
</template>

<script setup lang="ts">
import { IconAction } from '@webitel/ui-sdk/enums';
import { useTableEmpty } from '@webitel/ui-sdk/src/modules/TableComponentModule/composables/useTableEmpty';
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import { useUserAccessControl } from '../../../app/composables/useUserAccessControl';
import { usePlansCardStore } from '../stores';
import type { Plan, PlanCondition } from '../types/plan';
import PlanConditionPopup from './plan-condition-popup.vue';
import PlanConditionsTable from './plan-conditions-table.vue';

const modelValue = defineModel<Plan>({
	required: true,
});

const { disableUserInput } = useUserAccessControl();

const { t } = useI18n();
const cardStore = usePlansCardStore();

const conditions = computed(() => modelValue.value.conditions ?? []);

const { image: imageEmpty } = useTableEmpty({
	dataList: conditions,
});

const selected = ref<PlanCondition[]>([]);

const usedFields = computed(() => conditions.value.map(({ field }) => field));

const isPopupOpened = ref(false);
const editedCondition = ref<PlanCondition>();

const openPopup = (condition?: PlanCondition) => {
	editedCondition.value = condition;
	isPopupOpened.value = true;
};

const saveCondition = (condition: PlanCondition) => {
	modelValue.value.conditions = editedCondition.value
		? conditions.value.map((item) =>
				item === editedCondition.value ? condition : item,
			)
		: conditions.value.concat(condition);
	isPopupOpened.value = false;
};

const deleteConditions = (itemsToDelete: PlanCondition[]) => {
	modelValue.value.conditions = conditions.value.filter(
		(item) => !itemsToDelete.includes(item),
	);
	selected.value = [];
};

const refresh = () => {
	selected.value = [];
	cardStore.initialize();
};
</script>

<style lang="scss" scoped>
.opened-plan-conditions {
  gap: var(--spacing-sm);
}

.opened-plan-conditions__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
