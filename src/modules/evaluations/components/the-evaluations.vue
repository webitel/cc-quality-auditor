<template>
  <wt-page-wrapper
    :actions-panel="false"
    class="evaluations table-page"
  >
    <template #header>
      <wt-page-header hide-primary>
        <wt-breadcrumb :path="path" />
        <template #actions>
          <export-action
            :disabled="!tableStore.dataList.length || !hasExportDataGridAccess"
            :loading="isExporting"
            @export="exportFile"
          />
          <wt-button
            v-if="isMyQueue"
            :disabled="!myQueueStore.dataList.length || !hasReadAccess"
            @click="evaluate"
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
import { InteractionStatus } from '@webitel/api-services/enums';
import { useCardTabs } from '@webitel/ui-datalist/card';
import {
	AuditorSections,
	WtApplication,
	WtObject,
} from '@webitel/ui-sdk/enums';
import { SpecialGlobalAction } from '@webitel/ui-sdk/modules/Userinfo';
import ExportAction from '@webitel/ui-sdk/src/modules/CSVExport/components/export-action.vue';
import { useServerExportFile } from '@webitel/ui-sdk/src/modules/CSVExport/composables/useServerExportFile';
import { computed, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';

import { useUserAccessControl } from '../../../app/composables/useUserAccessControl';
import { EvaluationsTabName } from '../../../app/router/_internals/EvaluationsTabName.enum';
import RoutePaths from '../../../app/router/_internals/RoutePaths.enum';
import { InteractionChannel } from '../../interactions/enums/InteractionChannel.enum';
import { useUserinfoStore } from '../../userinfo/userInfoStore';
import EvaluationsAPIRepository from '../api/EvaluationsAPIRepository';
import { useMyQueueDatalistStore, useRatedByMeDatalistStore } from '../stores';

defineOptions({
	components: {
		ExportAction,
	},
});

const { t } = useI18n();

const router = useRouter();

const userinfoStore = useUserinfoStore();

const { hasReadAccess } = useUserAccessControl(WtObject.AuditRating);

const hasExportDataGridAccess = computed(() =>
	userinfoStore.hasSpecialGlobalActionAccess(
		SpecialGlobalAction.ExportDataGrid,
	),
);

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

const myQueueStore = useMyQueueDatalistStore();
const ratedByMeStore = useRatedByMeDatalistStore();

const tableStore = computed(() =>
	isMyQueue.value ? myQueueStore : ratedByMeStore,
);

const { isExporting, exportFile } = useServerExportFile({
	exportMethod: EvaluationsAPIRepository.exportData,
	filename: 'evaluations',
	params: () => ({
		...tableStore.value.filtersManager.getAllValues(),
		interactionStatus: [
			isMyQueue.value ? InteractionStatus.Pending : InteractionStatus.Completed,
		],
		sort: tableStore.value.sort,
		fields: tableStore.value.fields,
	}),
});

const evaluate = async () => {
	const { items } = await EvaluationsAPIRepository.getMyQueue({
		...myQueueStore.filtersManager.getAllValues(),
		sort: myQueueStore.sort,
		page: 1,
		size: 1,
	});
	const [first] = items;
	if (!first) return;
	router.push({
		name: `${AuditorSections.Evaluations}-card`,
		params: {
			type: InteractionChannel[first.type],
			id: first.id,
		},
		state: {
			returnTo: EvaluationsTabName.MyQueue,
		},
	});
};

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
