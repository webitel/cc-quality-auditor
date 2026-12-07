<template>
  <wt-page-wrapper
    :actions-panel="false"
    class="plans table-page"
  >
    <template #header>
      <wt-page-header
        :primary-action="() => open()"
        :primary-disabled="!hasCreateAccess"
      >
        <wt-breadcrumb :path="path" />
      </wt-page-header>
    </template>
    <template #main>
      <section class="table-section">
        <header class="table-title">
          <h3 class="table-title__title typo-heading-3">
            {{ t('plans.allPlans') }}
          </h3>
          <div class="table-title__actions-wrap">
            <wt-action-bar
              :include="[
                IconAction.REFRESH,
                IconAction.FILTERS,
                IconAction.COLUMNS,
              ]"
              @click:refresh="loadDataList"
            >
              <template #filters>
                <filters-actions-menu
                  :filters-manager="filtersManager"
                  :filter-options="filtersOptions"
                  :has-read-access="hasReadAccess"
                  @filter:reset-all="resetFilters"
                />
              </template>
              <template #search-bar>
                <dynamic-filter-search
                  :filters-manager="filtersManager"
                  :is-filters-restoring="isFiltersRestoring"
                  single-search-name="search"
                  @filter:add="addFilter"
                  @filter:update="updateFilter"
                  @filter:delete="deleteFilter"
                />
              </template>
              <template #columns>
                <wt-table-column-select
                  :headers="headers"
                  @change="updateShownHeaders"
                />
              </template>
            </wt-action-bar>
          </div>
        </header>

        <div class="table-section__table-wrapper">
          <wt-loader v-show="isLoading" />
          <wt-table
            v-show="!isLoading"
            :data="dataList"
            :headers="shownHeaders"
            :selectable="false"
            fixed-actions
            sortable
            resizable-columns
            reorderable-columns
            @sort="updateSort"
            @column-resize="columnResize"
            @column-reorder="columnReorder"
          >
            <template #name="{ item }">
              <wt-item-link
                :link="{
                  name: `${AuditorSections.Plans}-card`,
                  params: { id: item.id },
                }"
              >
                {{ item.name }}
              </wt-item-link>
            </template>
            <template #interactionType="{ item }">
              <wt-display-chip-items :items="getInteractionTypeItems(item)" />
            </template>
            <template #scorecard="{ item }">
              {{ item.scorecard?.name }}
            </template>
            <template #evaluators="{ item }">
              <wt-display-chip-items
                :items="item.evaluators"
                class="plans__evaluators"
              />
            </template>
            <template #open="{ item }">
              <wt-item-link :link="getInteractionsLink()">
                {{ item.open }}
              </wt-item-link>
            </template>
            <template #overdue="{ item }">
              <wt-item-link
                :class="{ 'plans__overdue--active': item.overdue > 0 }"
                :link="getInteractionsLink(true)"
              >
                {{ item.overdue }}
              </wt-item-link>
            </template>
            <template #state="{ item }">
              <wt-switcher
                :model-value="item.enabled"
                :disabled="!hasUpdateAccess"
                controlled
                @update:model-value="changeState(item, $event)"
              />
            </template>
            <template #createdAt="{ item }">
              <wt-time-tooltip :text="prettifyDateTime(item.createdAt)" />
            </template>
            <template #createdBy="{ item }">
              {{ item.createdBy?.name }}
            </template>
            <template #modifiedAt="{ item }">
              <wt-time-tooltip :text="prettifyDateTime(item.updatedAt)" />
            </template>
            <template #modifiedBy="{ item }">
              {{ item.updatedBy?.name }}
            </template>
            <template #actions="{ item }">
              <wt-icon-action
                :disabled="!hasUpdateAccess"
                action="edit"
                @click="open(item.id)"
              />
              <div
                v-tooltip="
                  item.hasCompleted && t('plans.delete.withEvaluationsHint')
                "
              >
                <wt-icon-action
                  :disabled="!hasDeleteAccess || item.hasCompleted"
                  action="delete"
                  @click="deletingPlan = item"
                />
              </div>
            </template>
            <template #column-filter="scope">
              <plans-column-filter v-bind="scope" />
            </template>
            <template #empty>
              <wt-empty
                :image="imageEmpty"
                :text="textEmpty"
              />
            </template>
          </wt-table>
          <wt-pagination
            v-show="dataList.length"
            :next="next"
            :prev="page > 1"
            :size="size"
            debounce
            @change="updateSize"
            @next="updatePage(page + 1)"
            @prev="updatePage(page - 1)"
          />
        </div>
      </section>
      <plans-disable-popup
        v-if="disablingPlan"
        :plan="disablingPlan"
        @close="disablingPlan = null"
        @confirm="disablePlan"
      />
      <plans-delete-popup
        v-if="deletingPlan"
        :callback="deletePlan"
        @close="deletingPlan = null"
      />
    </template>
  </wt-page-wrapper>
</template>

<script setup lang="ts">
import {
	DynamicFilterSearchComponent as DynamicFilterSearch,
	FiltersActionsMenuComponent as FiltersActionsMenu,
} from '@webitel/ui-datalist/filters';
import { WtDisplayChipItems, WtTimeTooltip } from '@webitel/ui-sdk/components';
import {
	AuditorSections,
	FormatDateMode,
	IconAction,
	WtApplication,
	WtObject,
} from '@webitel/ui-sdk/enums';
import { useTableEmpty } from '@webitel/ui-sdk/src/modules/TableComponentModule/composables/useTableEmpty';
import { formatDate } from '@webitel/ui-sdk/utils';
import { storeToRefs } from 'pinia';
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';

import { useUserAccessControl } from '../../../app/composables/useUserAccessControl';
import RoutePaths from '../../../app/router/_internals/RoutePaths.enum';
import { useUserinfoStore } from '../../userinfo/userInfoStore';
import PlansAPIRepository from '../api/PlansAPIRepository';
import { filtersOptions } from '../configs/filtersOptions';
import { getInteractionsLink } from '../scripts/getInteractionsLink';
import { usePlansDatalistStore } from '../stores';
import type { PlanListItem } from '../types/plan';
import PlansColumnFilter from './plans-column-filter.vue';
import PlansDeletePopup from './plans-delete-popup.vue';
import PlansDisablePopup from './plans-disable-popup.vue';

defineOptions({
	components: {
		DynamicFilterSearch,
		FiltersActionsMenu,
		WtDisplayChipItems,
		WtTimeTooltip,
		PlansColumnFilter,
		PlansDeletePopup,
		PlansDisablePopup,
	},
});

const { t } = useI18n();

const { hasReadAccess } = useUserinfoStore();

const { hasCreateAccess, hasUpdateAccess, hasDeleteAccess } =
	useUserAccessControl(WtObject.AuditPlan);

const tableStore = usePlansDatalistStore();

const {
	dataList,
	error,
	isLoading,
	page,
	size,
	next,
	headers,
	shownHeaders,
	filtersManager,
	isFiltersRestoring,
} = storeToRefs(tableStore);

const {
	initialize,
	loadDataList,
	updatePage,
	updateSize,
	updateSort,
	addFilter,
	updateFilter,
	deleteFilter,
	updateShownHeaders,
	columnResize,
	columnReorder,
	deleteEls,
} = tableStore;

initialize();

const resetFilters = () => {
	filtersManager.value.reset({
		exclude: [
			'search',
		],
	});
};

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

const getInteractionTypeItems = (item: PlanListItem) =>
	item.interactionTypes.map((type) => ({
		id: type,
		name: t(`objects.interactionType.${type}`),
	}));

const disablingPlan = ref<PlanListItem | null>(null);
const deletingPlan = ref<PlanListItem | null>(null);

const patchPlan = async (
	plan: PlanListItem,
	changes: Partial<PlanListItem>,
) => {
	const updatedPlan = await PlansAPIRepository.patch({
		id: plan.id,
		changes,
	});
	Object.assign(plan, updatedPlan);
};

const changeState = (item: PlanListItem, value: boolean) => {
	if (value || !item.open) {
		patchPlan(item, {
			enabled: value,
		});
		return;
	}
	disablingPlan.value = item;
};

const disablePlan = async (removePending: boolean) => {
	await patchPlan(disablingPlan.value, {
		enabled: false,
		removePending,
	});
	disablingPlan.value = null;
};

const router = useRouter();

const open = (id = 'new') =>
	router.push({
		name: `${AuditorSections.Plans}-card`,
		params: {
			id,
		},
	});

const deletePlan = () =>
	deleteEls([
		deletingPlan.value,
	]);

const prettifyDateTime = (timestamp?: string) =>
	formatDate(timestamp, FormatDateMode.DATETIME);

const { image: imageEmpty, text: textEmpty } = useTableEmpty(
	{
		dataList,
		error,
		filters: computed(() => filtersManager.value.getAllValues()),
		isLoading,
	},
	() => ({
		text: {
			empty: t('plans.noPlans'),
		},
	}),
);
</script>

<style lang="scss" scoped>
.plans {
  width: 100%;

  &__evaluators {
    white-space: nowrap;
  }

  &__overdue--active {
    --wt-item-link-text-color: var(--error-color);
  }
}
</style>
