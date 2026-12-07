import { ChannelType } from '@webitel/api-services/enums';

import { InteractionType } from '../../../modules/interactions/enums/InteractionType.enum';
import { SearchMode } from '../../../modules/interactions/enums/SearchMode.enum';

export default {
	audit: 'Аудит',
	scorecards: {
		scorecards: 'Сауалнама | Сауалнамалар',
		emptyWorkspace: 'Сауалнамалар әлі жасалмады',
		usedScorecardCantEdit:
			'Сауалнамада бағалар бар, оны өңдеуге болмайды. Оны ашып, көшірме жасау үшін БАСҚАША САҚТАУ пайдаланыңыз.',
		usedScorecardCantDelete: 'Сауалнама пайдаланылуда, оны жоюға болмайды.',
	},
	interactions: {
		allInteractions: 'Барлық өзара әрекеттер',
		transcribe: 'Транскриберлеу',
		assign: 'Тағайындау',
		assignInteractions:
			'Өзара әрекетті тағайындау | Өзара әрекеттерді тағайындау: {n}',
		me: '(мен)',
		deleteEvaluations: 'Бағалауларды жою | Бағалауларды жою: {n}',
		evaluationsWillBeDeleted: 'Бағалау жойылады. | Бұл бағалаулар жойылады.',
		interactionReturnsToNotEvaluated:
			'Өзара әрекет «Бағаланбаған» күйіне оралады.',
		interactionDate: 'Өзара әрекет күні',
		customer: 'Клиент',
		plan: 'Жоспар',
		contactReason: 'Хабарласу себебі',
		contactResult: 'Хабарласу нәтижесі',
		csat: 'CSAT',
		skipReason: 'Өткізіп жіберу себебі',
		interactionTypes: {
			[InteractionType[ChannelType.Call]]: ({ linked }) =>
				linked('objects.interactionType.call'),
			[InteractionType[ChannelType.Chat]]: ({ linked }) =>
				linked('objects.interactionType.chat'),
			[InteractionType[ChannelType.Email]]: ({ linked }) =>
				linked('objects.interactionType.email'),
		},
		searchModes: {
			[SearchMode.Search]: 'Қарапайым іздеу',
			[SearchMode.Fts]: 'Толық мәтінді іздеу',
			[SearchMode.Description]: 'Оператордың түсініктемесі',
		},
	},
	plans: {
		allPlans: 'Барлық жоспарлар',
		noPlans: 'Әзірге жоспарлар жоқ',
		evaluators: 'Бағалаушылар',
		overdue: 'Мерзімі өткен',
		priorityHint:
			'Егер өзара әрекет бірнеше жоспарға сәйкес келсе, бағалауды басымдығы жоғарырақ жоспар жасайды',
		conditions: {
			title: 'Шарттар',
			noConditions: 'Әзірге шарттар жоқ',
			addCondition: 'Шарт қосу',
			editCondition: 'Шартты өңдеу',
			variableFormat: 'key=value пішімін пайдаланыңыз',
		},
		assignment: {
			title: 'Тағайындау',
			dueIn: 'Мерзімі',
			volume: 'Көлемі',
			percent: 'Пайыз, %',
			volumes: {
				all: 'Барлығы',
				percent: 'Пайыз',
			},
			units: {
				hours: 'сағат',
				days: 'күн',
			},
			team: 'команда',
		},
		evaluation: {
			title: 'Бағалау',
			allowChangeScorecard:
				'Бағалаушыға басқа сауалнаманы таңдауға рұқсат беру',
			transcribeCalls: 'Бағалау жасалған кезде қоңырауларды транскриберлеу',
			transcriptionCallsOnly:
				'Транскрипция тек қоңыраулар үшін қолжетімді. Жалпы қойындысында Өзара әрекеттесу түріне Қоңырауды қосыңыз.',
		},
		disable: {
			action: 'Өшіру',
			title: 'Жоспарды өшіру',
			popupDescription:
				'Жоспарда {count} күтудегі бағалау бар. Ол бағалаушылардың кезектерінде қалады. | Жоспарда {count} күтудегі бағалау бар. Олар бағалаушылардың кезектерінде қалады.',
			removeFromQueues: 'Оларды кезектерден алып тастау',
		},
		delete: {
			popupDescription:
				'Сіз шынымен жоспарды жойғыңыз келетініне сенімдісіз бе? Бұл әрекетті қайтару мүмкін емес.',
			withEvaluationsHint:
				'Бағалауы бар жоспарды жою мүмкін емес. Оның орнына оны өшіріңіз.',
		},
	},
	startPage: {
		interactions: {
			text: 'Қоңыраулар, чаттар мен хаттарды іздеу, тағайындау және бағалау.',
		},
		plans: {
			text: 'Қандай өзара әрекеттерді бағалау керектігін, көлемін және бағалаушыларды баптау.',
		},
		scorecards: {
			text: 'Бағалау сауалнамаларын жасаңыз, критерийлердің салмағын белгілеңіз және сұрақтарды топтастырыңыз.',
		},
	},
	objects: {
		criterion: 'Критерий | Критерийлер',
	},
};
