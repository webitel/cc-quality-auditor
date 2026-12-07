import { ChannelType } from '@webitel/api-services/enums';

import { InteractionType } from '../../../modules/interactions/enums/InteractionType.enum';
import { SearchMode } from '../../../modules/interactions/enums/SearchMode.enum';

export default {
	audit: 'Аудит',
	scorecards: {
		scorecards: 'Анкета | Анкети',
		emptyWorkspace: 'Анкети ще не створені',
		usedScorecardCantEdit:
			'Анкета має оцінки, її не можна редагувати. Відкрийте її і скористайтеся ЗБЕРЕГТИ ЯК, щоб створити копію.',
		usedScorecardCantDelete: 'Анкета використовується, її не можна видалити.',
	},
	interactions: {
		allInteractions: 'Усі взаємодії',
		transcribe: 'Транскрибувати',
		assign: 'Призначити',
		assignInteractions: 'Призначити взаємодію | Призначити взаємодії: {n}',
		me: '(я)',
		deleteEvaluations: 'Видалити оцінки | Видалити оцінки: {n}',
		evaluationsWillBeDeleted: 'Оцінку буде видалено. | Оцінки буде видалено.',
		interactionReturnsToNotEvaluated:
			'Взаємодія повернеться в статус «Не оцінено».',
		interactionDate: 'Дата взаємодії',
		customer: 'Клієнт',
		plan: 'План',
		contactReason: 'Причина звернення',
		contactResult: 'Результат звернення',
		csat: 'CSAT',
		skipReason: 'Причина пропуску',
		interactionTypes: {
			[InteractionType[ChannelType.Call]]: ({ linked }) =>
				linked('objects.interactionType.call'),
			[InteractionType[ChannelType.Chat]]: ({ linked }) =>
				linked('objects.interactionType.chat'),
			[InteractionType[ChannelType.Email]]: ({ linked }) =>
				linked('objects.interactionType.email'),
		},
		searchModes: {
			[SearchMode.Search]: 'Звичайний пошук',
			[SearchMode.Fts]: 'Повнотекстовий пошук',
			[SearchMode.Description]: 'Коментар оператора',
		},
	},
	plans: {
		allPlans: 'Усі плани',
		noPlans: 'Планів ще немає',
		evaluators: 'Оцінювачі',
		overdue: 'Прострочені',
		priorityHint:
			'Якщо взаємодія підходить кільком планам, оцінку створює план з вищим пріоритетом',
		conditions: {
			title: 'Умови',
			noConditions: 'Умов ще немає',
			addCondition: 'Додати умову',
			editCondition: 'Редагувати умову',
			variableFormat: 'Використовуйте формат key=value',
		},
		assignment: {
			title: 'Призначення',
			dueIn: 'Термін',
			volume: 'Обсяг',
			percent: 'Відсоток, %',
			volumes: {
				all: 'Усі',
				percent: 'Відсоток',
			},
			units: {
				hours: 'годин',
				days: 'днів',
			},
			team: 'команда',
		},
		evaluation: {
			title: 'Оцінювання',
			allowChangeScorecard: 'Дозволити оцінювачу обрати іншу анкету',
			transcribeCalls: 'Транскрибувати дзвінки при створенні оцінки',
			transcriptionCallsOnly:
				'Транскрипція доступна лише для дзвінків. Додайте Дзвінок у Тип взаємодії на вкладці Загальне.',
		},
		disable: {
			action: 'Вимкнути',
			title: 'Вимкнути план',
			popupDescription:
				'У плані {count} оцінка в очікуванні. Вона лишиться в чергах оцінювачів. | У плані {count} оцінок в очікуванні. Вони лишаться в чергах оцінювачів.',
			removeFromQueues: 'Прибрати їх з черг',
		},
		delete: {
			popupDescription: 'Видалити план? Цю дію не можна скасувати.',
			withEvaluationsHint: 'План з оцінками не можна видалити. Вимкніть його.',
		},
	},
	startPage: {
		interactions: {
			text: 'Пошук дзвінків, чатів і листів, призначення та оцінювання.',
		},
		plans: {
			text: 'Налаштування, які взаємодії оцінювати, в якому обсязі та хто оцінює.',
		},
		scorecards: {
			text: 'Створення анкет оцінювання, ваги критеріїв і групування питань.',
		},
	},
	objects: {
		criterion: 'Критерій | Критерії',
	},
};
