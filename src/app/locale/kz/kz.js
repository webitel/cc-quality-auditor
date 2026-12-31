import { ChannelType, InteractionStatus } from '@webitel/api-services/enums';

import { EvaluationCardTab } from '../../../modules/evaluation-card/enums/EvaluationCardTab.enum';
import { InteractionType } from '../../../modules/interactions/enums/InteractionType.enum';
import { SearchMode } from '../../../modules/interactions/enums/SearchMode.enum';

export default {
	audit: 'Аудит',
	scorecards: {
		scorecards: 'Сауалнама | Сауалнамалар',
		emptyWorkspace: 'Сауалнамалар әлі жасалмады',
		usedScorecardCantEdit:
			'Сауалнамада бағалар бар, оны өңдеуге болмайды. Оны ашып, көшірме жасау үшін КӨШІРМЕНІ САҚТАУ пайдаланыңыз.',
		usedScorecardCantDelete: 'Сауалнама пайдаланылуда, оны жоюға болмайды.',
		interactionType: 'Өзара әрекеттесу түрі',
		interactionTypes: {
			[ChannelType.Call]: 'Қоңырау',
			[ChannelType.Chat]: 'Чат',
			[ChannelType.Email]: 'Email',
		},
		noPositiveRequiredCriterion:
			'Ең жоғары бағасы 0-ден асатын кемінде бір міндетті критерий қосыңыз.',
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
	evaluationCard: {
		tabs: {
			[EvaluationCardTab.Conversation]: 'Әңгіме',
			[EvaluationCardTab.Information]: 'Ақпарат',
			[EvaluationCardTab.ScreenRecording]: 'Экран жазбасы',
		},
		evaluation: 'Бағалау',
		selectScorecard: 'Бағалауды бастау үшін сауалнаманы таңдаңыз',
		skip: {
			action: 'Өткізіп жіберу',
			title: 'Өзара әрекетті өткізіп жіберу',
			popupDescription:
				'Өзара әрекет сіздің кезегіңізден алынып, өткізіп жіберілген деп белгіленеді.',
			reasonPlaceholder: 'Неліктен бұл өзара әрекетті өткізіп жібересіз?',
		},
		assignedTo: 'Тағайындалған',
		unavailable: {
			[InteractionStatus.Pending]: 'Сіз бұл өзара әрекетті бағалай алмайсыз',
			[InteractionStatus.Skipped]: 'Бұл өзара әрекет өткізіп жіберілді',
		},
		date: 'Күні',
		information: {
			unknown: 'Белгісіз',
			postprocessing: 'Өңдеуден кейін',
			empty: 'Әзірге ақпарат жоқ',
			csatComment: 'CSAT пікірі',
			answeredAt: 'Жауап берілген күн',
		},
		addComment: 'Түсініктеме қосу',
		clearSection: 'Жауапты тазалау',
		writeComment: 'Түсініктемеңізді жазыңыз',
		criterionDescription: 'Критерий сипаттамасы',
		changeScorecard: {
			action: 'Өзгерту',
			title: 'Сауалнаманы өзгерту',
			popupDescription:
				'Сауалнаманы өзгерту керек пе? Ағымдағы сауалнамадағы жауаптар тазаланады. Бұл әрекетті болдырмау мүмкін емес.',
		},
		answerAllRequired: 'Барлық міндетті критерийлерге жауап беріңіз',
		evaluationExists: {
			title: 'Бағалау бұрыннан бар',
			popupDescription:
				'Бұл өзара әрекет бағаланып қойған. Сіз жұмыс істеп жатқанда басқа пайдаланушы бағалауды сақтады. Сіздің өзгерістеріңіз сақталмады.',
		},
		queue: {
			position: '{m} ішінен {n}',
			saveAndNext: 'Сақтау және келесі',
		},
		result: {
			mandatory: 'Міндетті',
			optional: 'Қосымша',
			selectYes: '«Иә» таңдау',
			criticalViolations: 'Сыни бұзушылықтар',
			editedBy: 'Өзгерткен',
			less: 'Азырақ',
		},
	},
	startPage: {
		interactions: {
			text: 'Қоңыраулар, чаттар мен хаттарды іздеу, тағайындау және бағалау.',
		},
		scorecards: {
			text: 'Бағалау сауалнамаларын жасаңыз, критерийлердің салмағын белгілеңіз және сұрақтарды топтастырыңыз.',
		},
	},
	objects: {
		criterion: 'Критерий | Критерийлер',
	},
};
