<template>
  <wt-page-wrapper
    :actions-panel="false"
    class="evaluations table-page"
  >
    <template #header>
      <wt-page-header hide-primary>
        <wt-breadcrumb :path="path" />
        <template #actions>
          <export-action disabled />
          <wt-button
            v-if="isMyQueue"
            disabled
          >
            {{ t('evaluations.evaluate') }}
          </wt-button>
        </template>
      </wt-page-header>
    </template>
    <template #main>
      <div class="evaluations__tabs-group-wrapper">
        <wt-tabs
          :current="currentTab"
          :tabs="tabs"
          @change="changeTab"
        >
          <template #my-queue="{ tab }">
            <span class="evaluations__tab">
              {{ tab.text }}
              <wt-badge-new
                v-if="queueCount"
                :value="queueCount"
                severity="info"
              />
            </span>
          </template>
        </wt-tabs>
        <router-view @refresh="loadQueueCount" />
      </div>
    </template>
  </wt-page-wrapper>
</template>

<script setup lang="ts">
import { useCardTabs } from '@webitel/ui-datalist/card';
import { AuditorSections, WtApplication } from '@webitel/ui-sdk/enums';
import ExportAction from '@webitel/ui-sdk/src/modules/CSVExport/components/export-action.vue';
import { computed, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import { EvaluationsTabName } from '../../../app/router/_internals/EvaluationsTabName.enum';
import RoutePaths from '../../../app/router/_internals/RoutePaths.enum';
import EvaluationsAPIRepository from '../api/EvaluationsAPIRepository';

defineOptions({
	components: {
		ExportAction,
	},
});

const { t } = useI18n();

const tabs = computed(() => [
	{
		text: t('evaluations.myQueue'),
		value: 'my-queue',
		pathName: EvaluationsTabName.MyQueue,
	},
	{
		text: t('evaluations.ratedByMe'),
		value: 'rated-by-me',
		pathName: EvaluationsTabName.RatedByMe,
	},
]);

const { currentTab, changeTab } = useCardTabs(tabs);

const queueCount = ref(0);

const isMyQueue = computed(
	() => currentTab.value?.pathName === EvaluationsTabName.MyQueue,
);

const path = computed(() => [
	{
		name: t('audit'),
		route: RoutePaths.StartPage,
	},
	{
		name: t(
			`WtApplication.${WtApplication.Audit}.sections.${AuditorSections.Evaluations}`,
		),
		route: RoutePaths.Evaluations,
	},
]);

const loadQueueCount = async () => {
	queueCount.value = await EvaluationsAPIRepository.getQueueCount();
};

onMounted(loadQueueCount);
</script>

<style lang="scss" scoped>
.evaluations {
  width: 100%;

  &__tabs-group-wrapper {
    display: flex;
    flex-direction: column;
    width: 100%;
  }

  &__tab {
    display: flex;
    align-items: center;
    gap: var(--spacing-2xs);
  }
}
</style>
