import { ChannelType } from '@webitel/api-services/enums';

import { InteractionType } from '../../../modules/interactions/enums/InteractionType.enum';
import { SearchMode } from '../../../modules/interactions/enums/SearchMode.enum';

export default {
	audit: 'Audyt',
	scorecards: {
		scorecards: 'Arkusz ocen | Arkusze ocen',
		emptyWorkspace: 'Brak jeszcze arkuszy ocen',
		usedScorecardCantEdit:
			'Ten arkusz ocen ma oceny i nie można go edytować. Otwórz go i użyj ZAPISZ JAKO, aby utworzyć kopię.',
		usedScorecardCantDelete:
			'Ten arkusz ocen jest używany i nie można go usunąć.',
	},
	interactions: {
		allInteractions: 'Wszystkie interakcje',
		transcribe: 'Transkrybuj',
		assign: 'Przypisz',
		assignInteractions: 'Przypisz interakcję | Przypisz interakcje: {n}',
		me: '(ja)',
		deleteEvaluations: 'Usuń oceny | Usuń oceny: {n}',
		evaluationsWillBeDeleted:
			'Ocena zostanie usunięta. | Te oceny zostaną usunięte.',
		interactionReturnsToNotEvaluated:
			'Interakcja wróci do statusu „Nieocenione”.',
		interactionDate: 'Data interakcji',
		customer: 'Klient',
		plan: 'Plan',
		contactReason: 'Powód kontaktu',
		contactResult: 'Wynik kontaktu',
		csat: 'CSAT',
		skipReason: 'Powód pominięcia',
		interactionTypes: {
			[InteractionType[ChannelType.Call]]: ({ linked }) =>
				linked('objects.interactionType.call'),
			[InteractionType[ChannelType.Chat]]: ({ linked }) =>
				linked('objects.interactionType.chat'),
			[InteractionType[ChannelType.Email]]: ({ linked }) =>
				linked('objects.interactionType.email'),
		},
		searchModes: {
			[SearchMode.Search]: 'Zwykłe wyszukiwanie',
			[SearchMode.Fts]: 'Wyszukiwanie pełnotekstowe',
			[SearchMode.Description]: 'Komentarz agenta',
		},
	},
	plans: {
		allPlans: 'Wszystkie plany',
		noPlans: 'Brak planów',
		evaluators: 'Oceniający',
		overdue: 'Zaległe',
		priorityHint:
			'Jeśli interakcja pasuje do kilku planów, ocenę tworzy plan o wyższym priorytecie',
		conditions: {
			title: 'Warunki',
			noConditions: 'Brak warunków',
			addCondition: 'Dodaj warunek',
			editCondition: 'Edytuj warunek',
			variableFormat: 'Użyj formatu key=value',
		},
		assignment: {
			title: 'Przydział',
			dueIn: 'Termin',
			volume: 'Wolumen',
			percent: 'Procent, %',
			volumes: {
				all: 'Wszystkie',
				percent: 'Procent',
			},
			units: {
				hours: 'godzin',
				days: 'dni',
			},
			team: 'zespół',
		},
		evaluation: {
			title: 'Ocena',
			allowChangeScorecard: 'Zezwól oceniającemu na wybór innego arkusza ocen',
			transcribeCalls: 'Transkrybuj połączenia przy tworzeniu oceny',
			transcriptionCallsOnly:
				'Transkrypcja jest dostępna tylko dla połączeń. Dodaj Połączenie do Typu interakcji na karcie Ogólne.',
		},
		disable: {
			action: 'Wyłącz',
			title: 'Wyłącz plan',
			popupDescription:
				'Plan ma {count} oczekującą ocenę. Pozostanie w kolejkach oceniających. | Plan ma {count} oczekujących ocen. Pozostaną w kolejkach oceniających.',
			removeFromQueues: 'Usuń je z kolejek',
		},
		delete: {
			popupDescription:
				'Czy na pewno chcesz usunąć plan? Tej akcji nie można cofnąć.',
			withEvaluationsHint:
				'Planu z ocenami nie można usunąć. Zamiast tego go wyłącz.',
		},
	},
	startPage: {
		interactions: {
			text: 'Wyszukuj połączenia, czaty i e-maile, przydzielaj je lub oceniaj.',
		},
		plans: {
			text: 'Ustaw, które interakcje oceniać, w jakim zakresie i kto ocenia.',
		},
		scorecards: {
			text: 'Twórz arkusze ocen, ustawiaj wagi kryteriów i grupuj pytania.',
		},
	},
	objects: {
		criterion: 'Kryterium | Kryteria',
	},
};
