import { ChannelType } from '@webitel/api-services/enums';

import { InteractionType } from '../../../modules/interactions/enums/InteractionType.enum';
import { SearchMode } from '../../../modules/interactions/enums/SearchMode.enum';

export default {
	audit: 'Auditoría',
	scorecards: {
		scorecards: 'Hoja de puntuación | Hojas de puntuación',
		emptyWorkspace: 'Todavía no hay hojas de puntuación',
		usedScorecardCantEdit:
			'Esta hoja de puntuación tiene evaluaciones y no se puede editar. Ábrela y usa GUARDAR COMO para crear una copia.',
		usedScorecardCantDelete:
			'Esta hoja de puntuación está en uso y no se puede eliminar.',
	},
	interactions: {
		allInteractions: 'Todas las interacciones',
		transcribe: 'Transcribir',
		assign: 'Asignar',
		assignInteractions: 'Asignar interacción | Asignar {n} interacciones',
		me: '(yo)',
		deleteEvaluations: 'Eliminar evaluaciones | Eliminar {n} evaluaciones',
		evaluationsWillBeDeleted:
			'La evaluación será eliminada. | Estas evaluaciones serán eliminadas.',
		interactionReturnsToNotEvaluated: 'La interacción vuelve a «No evaluado».',
		interactionDate: 'Fecha de interacción',
		customer: 'Cliente',
		plan: 'Plan',
		contactReason: 'Motivo de contacto',
		contactResult: 'Resultado del contacto',
		csat: 'CSAT',
		skipReason: 'Motivo de omisión',
		interactionTypes: {
			[InteractionType[ChannelType.Call]]: ({ linked }) =>
				linked('objects.interactionType.call'),
			[InteractionType[ChannelType.Chat]]: ({ linked }) =>
				linked('objects.interactionType.chat'),
			[InteractionType[ChannelType.Email]]: ({ linked }) =>
				linked('objects.interactionType.email'),
		},
		searchModes: {
			[SearchMode.Search]: 'Búsqueda regular',
			[SearchMode.Fts]: 'Búsqueda de texto completo',
			[SearchMode.Description]: 'Comentario del agente',
		},
	},
	plans: {
		allPlans: 'Todos los planes',
		noPlans: 'Aún no hay planes',
		evaluators: 'Evaluadores',
		overdue: 'Vencidas',
		priorityHint:
			'Si una interacción coincide con varios planes, la evaluación la crea el plan con mayor prioridad',
		conditions: {
			title: 'Condiciones',
			noConditions: 'Aún no hay condiciones',
			addCondition: 'Añadir condición',
			editCondition: 'Editar condición',
			variableFormat: 'Use el formato key=value',
		},
		assignment: {
			title: 'Asignación',
			dueIn: 'Plazo',
			volume: 'Volumen',
			percent: 'Porcentaje, %',
			volumes: {
				all: 'Todas',
				percent: 'Porcentaje',
			},
			units: {
				hours: 'horas',
				days: 'días',
			},
			team: 'equipo',
		},
		evaluation: {
			title: 'Evaluación',
			allowChangeScorecard:
				'Permitir al evaluador elegir otra hoja de puntuación',
			transcribeCalls: 'Transcribir las llamadas al crear una evaluación',
			transcriptionCallsOnly:
				'La transcripción solo está disponible para llamadas. Añada Llamada a Tipo de interacción en la pestaña General.',
		},
		disable: {
			action: 'Desactivar',
			title: 'Desactivar plan',
			popupDescription:
				'El plan tiene {count} evaluación pendiente. Permanecerá en las colas de los evaluadores. | El plan tiene {count} evaluaciones pendientes. Permanecerán en las colas de los evaluadores.',
			removeFromQueues: 'Quitarlas de las colas',
		},
		delete: {
			popupDescription:
				'¿Estás seguro de que quieres eliminar el plan? Esta acción no se puede deshacer.',
			withEvaluationsHint:
				'Un plan con evaluaciones no se puede eliminar. Desactívalo en su lugar.',
		},
	},
	startPage: {
		interactions: {
			text: 'Busque llamadas, chats y correos electrónicos, asígnelos o evalúelos.',
		},
		plans: {
			text: 'Configure qué interacciones evaluar, los volúmenes y los evaluadores.',
		},
		scorecards: {
			text: 'Cree hojas de puntuación, defina el peso de los criterios y agrupe las preguntas.',
		},
	},
	objects: {
		criterion: 'Criterio | Criterios',
	},
};
