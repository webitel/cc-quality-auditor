<template>
  <wt-page-wrapper
    :actions-panel="false"
    class="plans table-page"
  >
    <template #header>
      <wt-page-header primary-disabled>
        <wt-breadcrumb :path="path" />
      </wt-page-header>
    </template>
    <template #main>
      <section class="table-section" />
    </template>
  </wt-page-wrapper>
</template>

<script setup lang="ts">
import { AuditorSections, WtApplication } from '@webitel/ui-sdk/enums';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

import RoutePaths from '../../../app/router/_internals/RoutePaths.enum';

const { t } = useI18n();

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
]);
</script>

<style lang="scss" scoped>
.plans {
  width: 100%;
}
</style>
