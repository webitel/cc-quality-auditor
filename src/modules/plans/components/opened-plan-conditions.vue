<template>
  <section class="table-section">
    <header class="table-title">
      <div class="table-title__actions-wrap">
        <wt-action-bar
          :include="[IconAction.ADD, IconAction.REFRESH, IconAction.DELETE]"
          :disabled:delete="!selected.length"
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
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { IconAction } from '@webitel/ui-sdk/enums';
import { useTableEmpty } from '@webitel/ui-sdk/src/modules/TableComponentModule/composables/useTableEmpty';
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import { usePlansCardStore } from '../stores';
import type { Plan, PlanCondition } from '../types/plan';
import PlanConditionsTable from './plan-conditions-table.vue';

const modelValue = defineModel<Plan>({
	required: true,
});

const { t } = useI18n();
const cardStore = usePlansCardStore();

const conditions = computed(() => modelValue.value.conditions ?? []);

const { image: imageEmpty } = useTableEmpty({
	dataList: conditions,
});

const selected = ref<PlanCondition[]>([]);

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
