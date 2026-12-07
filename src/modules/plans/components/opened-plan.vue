<template>
  <wt-page-wrapper
    :actions-panel="false"
    class="opened-card"
  >
    <template #header>
      <wt-page-header
        :primary-action="saveAction"
        :primary-text="saveText"
        :primary-disabled="disabledSave"
        :hide-primary="disableUserInput"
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
        @submit.prevent="saveAction"
      >
        <router-view v-slot="{ Component }">
          <component
            :is="Component"
            v-model="modelValue"
            :validation-fields="validationFields"
          >
            <template #tabs>
              <wt-tabs
                :current="currentTab"
                :tabs="tabs"
                @change="changeTab"
              />
            </template>
          </component>
        </router-view>
        <input
          type="submit"
          hidden
        >
      </form>
      <plans-disable-popup
        v-if="isDisablePopupOpened"
        :plan="originalItemInstance"
        @close="isDisablePopupOpened = false"
        @confirm="disableAndSave"
      />
    </template>
  </wt-page-wrapper>
</template>

<script setup lang="ts">
import { ChannelType } from '@webitel/api-services/enums';
import { useCardComponent, useCardTabs } from '@webitel/ui-datalist/card';
import { useClose } from '@webitel/ui-sdk/composables';
import { AuditorSections, WtApplication } from '@webitel/ui-sdk/enums';
import { computed, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';

import { useUserAccessControl } from '../../../app/composables/useUserAccessControl';
import { PlanTabName } from '../../../app/router/_internals/PlanTabName.enum';
import RoutePaths from '../../../app/router/_internals/RoutePaths.enum';
import { useErrorRedirectHandler } from '../../error-pages/composable/useErrorRedirectHandler';
import { usePlansCardStore } from '../stores';
import type { Plan } from '../types/plan';
import PlansDisablePopup from './plans-disable-popup.vue';

defineOptions({
	components: {
		PlansDisablePopup,
	},
});

const { t } = useI18n();
const { handleError } = useErrorRedirectHandler();
const { disableUserInput } = useUserAccessControl();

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
	{
		text: t('plans.conditions.title'),
		value: 'conditions',
		pathName: PlanTabName.Conditions,
	},
	{
		text: t('plans.assignment.title'),
		value: 'assignment',
		pathName: PlanTabName.Assignment,
	},
	{
		text: t('plans.evaluation.title'),
		value: 'evaluation',
		pathName: PlanTabName.Evaluation,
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

watch(
	() => modelValue.value.interactionTypes,
	(interactionTypes) => {
		if (!interactionTypes?.includes(ChannelType.Call)) {
			modelValue.value.transcribeCalls = false;
		}
	},
);

const isDisablePopupOpened = ref(false);

const saveAction = () => {
	const { enabled, open } = originalItemInstance.value;
	if (!enabled || modelValue.value.enabled || !open) return save();
	isDisablePopupOpened.value = true;
};

const disableAndSave = async (removePending: boolean) => {
	modelValue.value.removePending = removePending;
	await save();
	isDisablePopupOpened.value = false;
};
</script>
