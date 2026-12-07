import {
	AuditorSections,
	WtApplication,
	WtObject,
} from '@webitel/ui-sdk/enums';
import {
	createRouter,
	createWebHistory,
	type RouteRecordRaw,
} from 'vue-router';
import { PlanTabName } from './_internals/PlanTabName.enum';
import RouteNames from './_internals/RouteNames.enum';
import RoutePaths from './_internals/RoutePaths.enum';
import ScorerecordTabName from './_internals/ScorerecordTabNames.enum';
import { createAuthGuard } from './authGuard';

const TheAuditorWorkspace = () =>
	import('../components/the-auditor-workspace.vue');
const TheStartPage = () =>
	import('../../modules/start-page/components/the-start-page.vue');
const OpenedScorecard = () =>
	import('../../modules/scorecards/components/opened-scorecard.vue');
const Scorecards = () =>
	import('../../modules/scorecards/components/the-scorecards.vue');
const TheInteractions = () =>
	import('../../modules/interactions/components/the-interactions.vue');
const ThePlans = () => import('../../modules/plans/components/the-plans.vue');
const OpenedPlan = () =>
	import('../../modules/plans/components/opened-plan.vue');
const OpenedPlanGeneral = () =>
	import('../../modules/plans/components/opened-plan-general.vue');
const OpenedPlanConditions = () =>
	import('../../modules/plans/components/opened-plan-conditions.vue');
const OpenedPlanAssignment = () =>
	import('../../modules/plans/components/opened-plan-assignment.vue');
const OpenedPlanEvaluation = () =>
	import('../../modules/plans/components/opened-plan-evaluation.vue');
const OpenedEvaluation = () =>
	import('../../modules/evaluation-card/components/opened-evaluation.vue');
const AccessDenied = () =>
	import('../components/utils/access-denied-component.vue');

const Criteria = () =>
	import('../../modules/scorecards/components/opened-scorecard-criteria.vue');
const General = () =>
	import('../../modules/scorecards/components/opened-scorecard-general.vue');
const NotFound = () =>
	import('../../modules/error-pages/components/the-not-found-component.vue');

const routes: RouteRecordRaw[] = [
	{
		path: '/',
		name: 'auditor-workspace',
		redirect: {
			name: RouteNames.StartPage,
		},
		component: TheAuditorWorkspace,
		meta: {
			WtApplication: WtApplication.Audit,
		},
		children: [
			{
				path: RoutePaths.StartPage,
				name: RouteNames.StartPage,
				component: TheStartPage,
			},
			{
				path: RoutePaths.Scorecards,
				name: AuditorSections.Scorecards,
				component: Scorecards,
				meta: {
					WtObject: WtObject.AuditForm,
					UiSection: AuditorSections.Scorecards,
				},
			},
			{
				path: `${RoutePaths.Scorecards}/:id`,
				name: `${AuditorSections.Scorecards}-card`,
				component: OpenedScorecard,
				redirect: {
					name: ScorerecordTabName.GENERAL,
				},
				meta: {
					WtObject: WtObject.AuditForm,
					UiSection: AuditorSections.Scorecards,
				},
				children: [
					{
						path: 'general',
						name: ScorerecordTabName.GENERAL,
						component: General,
					},
					{
						path: 'criteria',
						name: ScorerecordTabName.CRITERIA,
						component: Criteria,
					},
				],
			},
			{
				path: RoutePaths.Interactions,
				name: AuditorSections.Interactions,
				component: TheInteractions,
				meta: {
					WtObject: WtObject.AuditRating,
					UiSection: AuditorSections.Interactions,
				},
			},
			{
				path: `${RoutePaths.Interactions}/:id`,
				name: `${AuditorSections.Interactions}-card`,
				component: OpenedEvaluation,
				meta: {
					WtObject: WtObject.AuditRating,
					UiSection: AuditorSections.Interactions,
				},
			},
			{
				path: RoutePaths.Plans,
				name: AuditorSections.Plans,
				component: ThePlans,
				meta: {
					WtObject: WtObject.AuditPlan,
					UiSection: AuditorSections.Plans,
				},
			},
			{
				path: `${RoutePaths.Plans}/:id`,
				name: `${AuditorSections.Plans}-card`,
				component: OpenedPlan,
				meta: {
					WtObject: WtObject.AuditPlan,
					UiSection: AuditorSections.Plans,
				},
				redirect: {
					name: PlanTabName.General,
				},
				children: [
					{
						path: 'general',
						name: PlanTabName.General,
						component: OpenedPlanGeneral,
					},
					{
						path: 'conditions',
						name: PlanTabName.Conditions,
						component: OpenedPlanConditions,
					},
					{
						path: 'assignment',
						name: PlanTabName.Assignment,
						component: OpenedPlanAssignment,
					},
					{
						path: 'evaluation',
						name: PlanTabName.Evaluation,
						component: OpenedPlanEvaluation,
					},
				],
			},
			{
				path: '/:pathMatch(.*)*',
				component: NotFound,
			},
			{
				path: '/404',
				name: 'not-found',
				component: NotFound,
			},
		],
	},
	{
		path: '/access-denied',
		name: 'access-denied',
		component: AccessDenied,
	},
];

export let router = null;

export const initRouter = async ({
	beforeEach = [],
	onUnauthorized = () => {},
} = {}) => {
	router = createRouter({
		history: createWebHistory(import.meta.env.BASE_URL),
		scrollBehavior() {
			return {
				left: 0,
				top: 0,
			};
		},
		routes,
	});

	router.beforeEach(
		createAuthGuard({
			onUnauthorized,
		}),
	);

	beforeEach.forEach((guard) => {
		router.beforeEach(guard);
	});

	return router;
};
