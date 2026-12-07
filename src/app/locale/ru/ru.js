import { ChannelType } from '@webitel/api-services/enums';

import { InteractionType } from '../../../modules/interactions/enums/InteractionType.enum';
import { SearchMode } from '../../../modules/interactions/enums/SearchMode.enum';

export default {
	audit: 'Аудит',
	scorecards: {
		scorecards: 'Анкета | Анкеты',
		emptyWorkspace: 'Анкеты еще не созданы',
		usedScorecardCantEdit:
			'У анкеты есть оценки, её нельзя редактировать. Откройте её и используйте СОХРАНИТЬ КАК, чтобы создать копию.',
		usedScorecardCantDelete: 'Анкета используется, её нельзя удалить.',
	},
	interactions: {
		allInteractions: 'Все взаимодействия',
		transcribe: 'Транскрибировать',
		assign: 'Назначить',
		assignInteractions:
			'Назначить взаимодействие | Назначить взаимодействия: {n}',
		me: '(я)',
		deleteEvaluations: 'Удалить оценки | Удалить оценки: {n}',
		evaluationsWillBeDeleted: 'Оценка будет удалена. | Оценки будут удалены.',
		interactionReturnsToNotEvaluated:
			'Взаимодействие вернётся в статус «Не оценено».',
		interactionDate: 'Дата взаимодействия',
		customer: 'Клиент',
		plan: 'План',
		contactReason: 'Причина обращения',
		contactResult: 'Результат обращения',
		csat: 'CSAT',
		skipReason: 'Причина пропуска',
		interactionTypes: {
			[InteractionType[ChannelType.Call]]: ({ linked }) =>
				linked('objects.interactionType.call'),
			[InteractionType[ChannelType.Chat]]: ({ linked }) =>
				linked('objects.interactionType.chat'),
			[InteractionType[ChannelType.Email]]: ({ linked }) =>
				linked('objects.interactionType.email'),
		},
		searchModes: {
			[SearchMode.Search]: 'Обычный поиск',
			[SearchMode.Fts]: 'Полнотекстовый поиск',
			[SearchMode.Description]: 'Комментарий оператора',
		},
	},
	plans: {
		allPlans: 'Все планы',
		noPlans: 'Планов пока нет',
		evaluators: 'Оценщики',
		overdue: 'Просроченные',
		priorityHint:
			'Если взаимодействие подходит нескольким планам, оценку создаёт план с более высоким приоритетом',
		conditions: {
			title: 'Условия',
			noConditions: 'Условий пока нет',
			addCondition: 'Добавить условие',
			editCondition: 'Редактировать условие',
			variableFormat: 'Используйте формат key=value',
		},
		assignment: {
			title: 'Назначение',
			dueIn: 'Срок',
			volume: 'Объём',
			percent: 'Процент, %',
			volumes: {
				all: 'Все',
				percent: 'Процент',
			},
			units: {
				hours: 'часов',
				days: 'дней',
			},
			team: 'команда',
		},
		evaluation: {
			title: 'Оценивание',
			allowChangeScorecard: 'Разрешить оценщику выбрать другую анкету',
			transcribeCalls: 'Транскрибировать звонки при создании оценки',
			transcriptionCallsOnly:
				'Транскрипция доступна только для звонков. Добавьте Звонок в Тип взаимодействия на вкладке Общее.',
		},
		disable: {
			action: 'Выключить',
			title: 'Выключить план',
			popupDescription:
				'В плане {count} ожидающая оценка. Она останется в очередях оценщиков. | В плане {count} ожидающих оценок. Они останутся в очередях оценщиков.',
			removeFromQueues: 'Убрать их из очередей',
		},
		delete: {
			popupDescription: 'Удалить план? Это действие нельзя отменить.',
			withEvaluationsHint: 'План с оценками нельзя удалить. Выключите его.',
		},
	},
	startPage: {
		interactions: {
			text: 'Поиск звонков, чатов и писем, назначение и оценивание.',
		},
		plans: {
			text: 'Настройка, какие взаимодействия оценивать, в каком объёме и кто оценивает.',
		},
		scorecards: {
			text: 'Создание анкет оценивания, веса критериев и группировка вопросов.',
		},
	},
	objects: {
		criterion: 'Критерий | Критерии',
	},
};
