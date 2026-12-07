<template>
  <wt-page-wrapper class="evaluations table-page">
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
      <section class="table-section">
        <header class="table-title">
          <wt-tabs
            :current="currentTab"
            :tabs="tabs"
            @change="changeTab"
          />
        </header>
        <router-view />
      </section>
    </template>
  </wt-page-wrapper>
</template>

<script setup lang="ts">
import { useCardTabs } from '@webitel/ui-datalist/card';
import { AuditorSections, WtApplication } from '@webitel/ui-sdk/enums';
import ExportAction from '@webitel/ui-sdk/src/modules/CSVExport/components/export-action.vue';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

import { EvaluationsTabName } from '../../../app/router/_internals/EvaluationsTabName.enum';
import RoutePaths from '../../../app/router/_internals/RoutePaths.enum';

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
</script>

<style lang="scss" scoped>
.evaluations {
  width: 100%;
}
</style>
