import { ChannelType, InteractionStatus } from '@webitel/api-services/enums';

import { EvaluationCardTab } from '../../../modules/evaluation-card/enums/EvaluationCardTab.enum';
import { InteractionType } from '../../../modules/interactions/enums/InteractionType.enum';
import { SearchMode } from '../../../modules/interactions/enums/SearchMode.enum';

export default {
	audit: 'Аудит',
	scorecards: {
		scorecards: 'Анкета | Анкети',
		emptyWorkspace: 'Анкети ще не створені',
		usedScorecardCantEdit:
			'Анкета має оцінки, її не можна редагувати. Відкрийте її і скористайтеся ЗБЕРЕГТИ КОПІЮ, щоб створити копію.',
		usedScorecardCantDelete: 'Анкета використовується, її не можна видалити.',
		interactionType: 'Тип взаємодії',
		interactionTypes: {
			[ChannelType.Call]: 'Дзвінок',
			[ChannelType.Chat]: 'Чат',
			[ChannelType.Email]: 'Email',
		},
		noPositiveRequiredCriterion:
			'Додайте хоча б один обов’язковий критерій з максимальним балом більше 0.',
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
	evaluationCard: {
		tabs: {
			[EvaluationCardTab.Conversation]: 'Розмова',
			[EvaluationCardTab.Information]: 'Інформація',
			[EvaluationCardTab.ScreenRecording]: 'Запис екрану',
		},
		evaluation: 'Оцінка',
		selectScorecard: 'Оберіть анкету, щоб почати оцінювання',
		skip: {
			action: 'Пропустити',
			title: 'Пропустити взаємодію',
			popupDescription:
				'Взаємодію буде прибрано з вашої черги й позначено як пропущену.',
			reasonPlaceholder: 'Чому ви пропускаєте цю взаємодію?',
		},
		assignedTo: 'Призначено',
		unavailable: {
			[InteractionStatus.Pending]: 'Ви не можете оцінити цю взаємодію',
			[InteractionStatus.Skipped]: 'Цю взаємодію пропущено',
		},
		date: 'Дата',
		information: {
			unknown: 'Невідомо',
			postprocessing: 'Постобробка',
			empty: 'Інформації ще немає',
			csatComment: 'Коментар CSAT',
			answeredAt: 'Дата відповіді',
		},
		addComment: 'Додати коментар',
		clearSection: 'Очистити відповідь',
		writeComment: 'Напишіть коментар',
		criterionDescription: 'Опис критерію',
		changeScorecard: {
			action: 'Змінити',
			title: 'Змінити анкету',
			popupDescription:
				'Змінити анкету? Відповіді в поточній анкеті буде очищено. Цю дію не можна скасувати.',
		},
		answerAllRequired: 'Дайте відповідь на всі обовʼязкові критерії',
		evaluationExists: {
			title: 'Оцінка вже існує',
			popupDescription:
				'Цю взаємодію вже оцінено. Інший користувач зберіг оцінку, поки ви працювали. Ваші зміни не збережено.',
		},
		queue: {
			position: '{n} з {m}',
			saveAndNext: 'Зберегти й наступна',
		},
		result: {
			mandatory: "Обов'язкові",
			optional: 'Опціональні',
			selectYes: 'Вибір «Так»',
			criticalViolations: 'Критичні порушення',
			editedBy: 'Змінено',
			less: 'Менше',
		},
	},
	startPage: {
		interactions: {
			text: 'Пошук дзвінків, чатів і листів, призначення та оцінювання.',
		},
		scorecards: {
			text: 'Створення анкет оцінювання, ваги критеріїв і групування питань.',
		},
	},
	objects: {
		criterion: 'Критерій | Критерії',
	},
};
