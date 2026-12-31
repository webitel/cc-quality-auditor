import { ChannelType, InteractionStatus } from '@webitel/api-services/enums';

import { EvaluationCardTab } from '../../../modules/evaluation-card/enums/EvaluationCardTab.enum';
import { InteractionType } from '../../../modules/interactions/enums/InteractionType.enum';
import { SearchMode } from '../../../modules/interactions/enums/SearchMode.enum';

export default {
	audit: 'Аудит',
	scorecards: {
		scorecards: 'Анкета | Анкеты',
		emptyWorkspace: 'Анкеты еще не созданы',
		usedScorecardCantEdit:
			'У анкеты есть оценки, её нельзя редактировать. Откройте её и используйте СОХРАНИТЬ КОПИЮ, чтобы создать копию.',
		usedScorecardCantDelete: 'Анкета используется, её нельзя удалить.',
		interactionType: 'Тип взаимодействия',
		interactionTypes: {
			[ChannelType.Call]: 'Звонок',
			[ChannelType.Chat]: 'Чат',
			[ChannelType.Email]: 'Email',
		},
		noPositiveRequiredCriterion:
			'Добавьте хотя бы один обязательный критерий с максимальным баллом больше 0.',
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
	evaluationCard: {
		tabs: {
			[EvaluationCardTab.Conversation]: 'Разговор',
			[EvaluationCardTab.Information]: 'Информация',
			[EvaluationCardTab.ScreenRecording]: 'Запись экрана',
		},
		evaluation: 'Оценка',
		selectScorecard: 'Выберите анкету, чтобы начать оценивание',
		skip: {
			action: 'Пропустить',
			title: 'Пропустить взаимодействие',
			popupDescription:
				'Взаимодействие будет убрано из вашей очереди и помечено как пропущенное.',
			reasonPlaceholder: 'Почему вы пропускаете это взаимодействие?',
		},
		assignedTo: 'Назначено',
		unavailable: {
			[InteractionStatus.Pending]: 'Вы не можете оценить это взаимодействие',
			[InteractionStatus.Skipped]: 'Это взаимодействие пропущено',
		},
		date: 'Дата',
		information: {
			unknown: 'Неизвестно',
			postprocessing: 'Постобработка',
			empty: 'Информации пока нет',
			csatComment: 'Комментарий CSAT',
			answeredAt: 'Дата ответа',
		},
		addComment: 'Добавить комментарий',
		clearSection: 'Очистить ответ',
		writeComment: 'Напишите комментарий',
		criterionDescription: 'Описание критерия',
		changeScorecard: {
			action: 'Изменить',
			title: 'Изменить анкету',
			popupDescription:
				'Изменить анкету? Ответы в текущей анкете будут очищены. Это действие нельзя отменить.',
		},
		answerAllRequired: 'Ответьте на все обязательные критерии',
		evaluationExists: {
			title: 'Оценка уже существует',
			popupDescription:
				'Это взаимодействие уже оценено. Другой пользователь сохранил оценку, пока вы работали. Ваши изменения не сохранены.',
		},
		queue: {
			position: '{n} из {m}',
			saveAndNext: 'Сохранить и следующая',
		},
		result: {
			mandatory: 'Обязательные',
			optional: 'Опциональные',
			selectYes: 'Выбор «Да»',
			criticalViolations: 'Критические нарушения',
			editedBy: 'Изменено',
			less: 'Меньше',
		},
	},
	startPage: {
		interactions: {
			text: 'Поиск звонков, чатов и писем, назначение и оценивание.',
		},
		scorecards: {
			text: 'Создание анкет оценивания, веса критериев и группировка вопросов.',
		},
	},
	objects: {
		criterion: 'Критерий | Критерии',
	},
};
