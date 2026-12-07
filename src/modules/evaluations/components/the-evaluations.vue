<template>
  <wt-page-wrapper class="evaluations table-page">
    <template #header>
      <wt-page-header hide-primary>
        <wt-breadcrumb :path="path" />
      </wt-page-header>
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
