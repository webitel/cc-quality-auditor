import { ChannelType } from '@webitel/api-services/enums';

import { InteractionType } from '../../../modules/interactions/enums/InteractionType.enum';
import { SearchMode } from '../../../modules/interactions/enums/SearchMode.enum';

export default {
	audit: 'Audit',
	scorecards: {
		scorecards: 'Fișă de evaluare | Fișe de evaluare',
		emptyWorkspace: 'Nu există încă fișe de evaluare',
		usedScorecardCantEdit:
			'Această fișă de evaluare are evaluări și nu poate fi editată. Deschide-o și folosește SALVEAZĂ CA pentru a crea o copie.',
		usedScorecardCantDelete:
			'Această fișă de evaluare este în uz și nu poate fi ștearsă.',
	},
	interactions: {
		allInteractions: 'Toate interacțiunile',
		transcribe: 'Transcrie',
		assign: 'Atribuie',
		assignInteractions: 'Atribuie interacțiunea | Atribuie {n} interacțiuni',
		me: '(eu)',
		deleteEvaluations: 'Șterge evaluările | Șterge {n} evaluări',
		evaluationsWillBeDeleted:
			'Evaluarea va fi ștearsă. | Aceste evaluări vor fi șterse.',
		interactionReturnsToNotEvaluated: 'Interacțiunea revine la „Neevaluat”.',
		interactionDate: 'Data interacțiunii',
		customer: 'Client',
		plan: 'Plan',
		contactReason: 'Motivul contactului',
		contactResult: 'Rezultatul contactului',
		csat: 'CSAT',
		skipReason: 'Motivul omiterii',
		interactionTypes: {
			[InteractionType[ChannelType.Call]]: ({ linked }) =>
				linked('objects.interactionType.call'),
			[InteractionType[ChannelType.Chat]]: ({ linked }) =>
				linked('objects.interactionType.chat'),
			[InteractionType[ChannelType.Email]]: ({ linked }) =>
				linked('objects.interactionType.email'),
		},
		searchModes: {
			[SearchMode.Search]: 'Căutare regulată',
			[SearchMode.Fts]: 'Căutare text complet',
			[SearchMode.Description]: 'Comentariul agentului',
		},
	},
	plans: {
		allPlans: 'Toate planurile',
		noPlans: 'Încă nu există planuri',
		evaluators: 'Evaluatori',
		overdue: 'Restante',
		priorityHint:
			'Dacă o interacțiune corespunde mai multor planuri, evaluarea este creată de planul cu prioritatea mai mare',
		conditions: {
			title: 'Condiții',
			noConditions: 'Încă nu există condiții',
			addCondition: 'Adăugați condiție',
			editCondition: 'Editați condiția',
			variableFormat: 'Utilizați formatul key=value',
		},
		assignment: {
			title: 'Atribuire',
			dueIn: 'Termen',
			volume: 'Volum',
			percent: 'Procent, %',
			volumes: {
				all: 'Toate',
				percent: 'Procent',
			},
			units: {
				hours: 'ore',
				days: 'zile',
			},
			team: 'echipă',
		},
		evaluation: {
			title: 'Evaluare',
			allowChangeScorecard:
				'Permiteți evaluatorului să aleagă altă fișă de evaluare',
			transcribeCalls: 'Transcrie apelurile la crearea unei evaluări',
			transcriptionCallsOnly:
				'Transcrierea este disponibilă doar pentru apeluri. Adăugați Apel la Tip de interacțiune în fila General.',
		},
		disable: {
			action: 'Dezactivează',
			title: 'Dezactivează planul',
			popupDescription:
				'Planul are {count} evaluare în așteptare. Aceasta va rămâne în cozile evaluatorilor. | Planul are {count} evaluări în așteptare. Acestea vor rămâne în cozile evaluatorilor.',
			removeFromQueues: 'Elimină-le din cozi',
		},
		delete: {
			popupDescription:
				'Sigur doriți să ștergeți planul? Această acțiune nu poate fi anulată.',
			withEvaluationsHint:
				'Planul cu evaluări nu poate fi șters. Dezactivați-l în schimb.',
		},
	},
	startPage: {
		interactions: {
			text: 'Căutați apeluri, chaturi și e-mailuri, atribuiți-le sau evaluați-le.',
		},
		plans: {
			text: 'Setați ce interacțiuni să fie evaluate, volumele și evaluatorii.',
		},
		scorecards: {
			text: 'Creați fișe de evaluare, setați ponderea criteriilor și grupați întrebările.',
		},
	},
	objects: {
		criterion: 'Criteriu | Criterii',
	},
};
