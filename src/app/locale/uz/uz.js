import { ChannelType } from '@webitel/api-services/enums';

import { InteractionType } from '../../../modules/interactions/enums/InteractionType.enum';
import { SearchMode } from '../../../modules/interactions/enums/SearchMode.enum';

export default {
	audit: 'Audit',
	scorecards: {
		scorecards: 'Baholash varaqasi | Baholash varaqalari',
		emptyWorkspace: 'Hozircha baholash varaqalari mavjud emas',
		usedScorecardCantEdit:
			'Bu baholash varaqasida baholar mavjud, uni tahrirlab bo‘lmaydi. Uni oching va nusxa yaratish uchun BOSHQA NOM BILAN SAQLASH dan foydalaning.',
		usedScorecardCantDelete:
			'Bu baholash varaqasi foydalanilmoqda, uni o‘chirib bo‘lmaydi.',
	},
	interactions: {
		allInteractions: "Barcha o'zaro aloqalar",
		transcribe: 'Transkriptsiya qilish',
		assign: 'Tayinlash',
		assignInteractions:
			"O'zaro aloqani tayinlash | O'zaro aloqalarni tayinlash: {n}",
		me: '(men)',
		deleteEvaluations: "Baholarni o'chirish | Baholarni o'chirish: {n}",
		evaluationsWillBeDeleted: "Baho o'chiriladi. | Bu baholar o'chiriladi.",
		interactionReturnsToNotEvaluated:
			"O'zaro aloqa «Baholanmagan» holatiga qaytadi.",
		interactionDate: "O'zaro aloqa sanasi",
		customer: 'Mijoz',
		plan: 'Reja',
		contactReason: 'Murojaat sababi',
		contactResult: 'Murojaat natijasi',
		csat: 'CSAT',
		skipReason: "O'tkazib yuborish sababi",
		interactionTypes: {
			[InteractionType[ChannelType.Call]]: ({ linked }) =>
				linked('objects.interactionType.call'),
			[InteractionType[ChannelType.Chat]]: ({ linked }) =>
				linked('objects.interactionType.chat'),
			[InteractionType[ChannelType.Email]]: ({ linked }) =>
				linked('objects.interactionType.email'),
		},
		searchModes: {
			[SearchMode.Search]: 'Oddiy qidiruv',
			[SearchMode.Fts]: "To'liq matnli qidiruv",
			[SearchMode.Description]: 'Agent izohi',
		},
	},
	plans: {
		allPlans: 'Barcha rejalar',
		noPlans: "Hozircha rejalar yo'q",
		evaluators: 'Baholovchilar',
		overdue: "Muddati o'tgan",
		priorityHint:
			"Agar o'zaro aloqa bir nechta rejaga mos kelsa, baholashni ustuvorligi yuqoriroq reja yaratadi",
		conditions: {
			title: 'Shartlar',
			noConditions: "Hali shartlar yo'q",
			addCondition: "Shart qo'shish",
			editCondition: 'Shartni tahrirlash',
			variableFormat: 'key=value formatidan foydalaning',
		},
		assignment: {
			title: 'Tayinlash',
			dueIn: 'Muddat',
			volume: 'Hajm',
			percent: 'Foiz, %',
			volumes: {
				all: 'Hammasi',
				percent: 'Foiz',
			},
			units: {
				hours: 'soat',
				days: 'kun',
			},
			team: 'jamoa',
		},
		evaluation: {
			title: 'Baholash',
			allowChangeScorecard:
				'Baholovchiga boshqa baholash varaqasini tanlashga ruxsat berish',
			transcribeCalls:
				"Baholash yaratilganda qo'ng'iroqlarni transkriptsiya qilish",
			transcriptionCallsOnly:
				"Transkriptsiya faqat qo'ng'iroqlar uchun mavjud. Umumiy yorlig'ida Muloqot turiga Qo'ng'iroqni qo'shing.",
		},
		disable: {
			action: "O'chirish",
			title: "Rejani o'chirish",
			popupDescription:
				'Rejada {count} ta kutilayotgan baholash bor. U baholovchilar navbatlarida qoladi. | Rejada {count} ta kutilayotgan baholash bor. Ular baholovchilar navbatlarida qoladi.',
			removeFromQueues: 'Ularni navbatlardan olib tashlash',
		},
		delete: {
			popupDescription:
				"Rejani o'chirishni xohlaysizmi? Bu amalni qaytarib bo'lmaydi.",
			withEvaluationsHint:
				"Baholashlari bor rejani o'chirib bo'lmaydi. Uning o'rniga uni o'chirib qo'ying.",
		},
	},
	startPage: {
		interactions: {
			text: "Qo'ng'iroqlar, chatlar va xatlarni qidiring, ularni tayinlang yoki baholang.",
		},
		plans: {
			text: "Qaysi o'zaro aloqalarni baholash, hajmi va baholovchilarni sozlash.",
		},
		scorecards: {
			text: 'Baholash varaqalarini yarating, mezonlar vaznini belgilang va savollarni guruhlang.',
		},
	},
	objects: {
		criterion: 'Mezon | Mezonlar',
	},
};
