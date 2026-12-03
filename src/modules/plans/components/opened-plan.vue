<template>
  <wt-page-wrapper
    :actions-panel="false"
    class="opened-card"
  >
    <template #header>
      <wt-page-header
        :primary-action="save"
        :primary-text="saveText"
        :primary-disabled="disabledSave"
        :secondary-action="close"
      >
        <wt-breadcrumb :path="path" />
      </wt-page-header>
    </template>

    <template #main>
      <wt-loader v-if="debouncedIsLoading" />
      <form
        v-else
        class="opened-card-tabs"
        @submit.prevent="save"
      >
        <wt-tabs
          :current="currentTab"
          :tabs="tabs"
          @change="changeTab"
        />
        <router-view v-slot="{ Component }">
          <component
            :is="Component"
            v-model="modelValue"
            :validation-fields="validationFields"
          />
        </router-view>
        <input
          type="submit"
          hidden
        >
      </form>
    </template>
  </wt-page-wrapper>
</template>

<script setup lang="ts">
import { useCardComponent, useCardTabs } from '@webitel/ui-datalist/card';
import { useClose } from '@webitel/ui-sdk/composables';
import { AuditorSections, WtApplication } from '@webitel/ui-sdk/enums';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

import { PlanTabName } from '../../../app/router/_internals/PlanTabName.enum';
import RoutePaths from '../../../app/router/_internals/RoutePaths.enum';
import { useErrorRedirectHandler } from '../../error-pages/composable/useErrorRedirectHandler';
import { usePlansCardStore } from '../stores';
import type { Plan } from '../types/plan';

const { t } = useI18n();
const { handleError } = useErrorRedirectHandler();

const {
	modelValue,
	debouncedIsLoading,
	originalItemInstance,
	isNew,
	saveText,
	disabledSave,
	validationFields,
	save,
} = useCardComponent<Plan>({
	useCardStore: usePlansCardStore,
	onLoadErrorHandler: handleError,
});

const tabs = computed(() => [
	{
		text: t('reusable.general'),
		value: 'general',
		pathName: PlanTabName.General,
	},
]);

const { currentTab, changeTab } = useCardTabs(tabs);
const { close } = useClose(AuditorSections.Plans);

const path = computed(() => [
	{
		name: t('audit'),
		route: RoutePaths.StartPage,
	},
	{
		name: t(
			`WtApplication.${WtApplication.Audit}.sections.${AuditorSections.Plans}`,
		),
		route: RoutePaths.Plans,
	},
	{
		name: isNew.value ? t('reusable.new') : originalItemInstance.value?.name,
	},
]);
</script>
