import { ChannelType, InteractionStatus } from '@webitel/api-services/enums';

import { EvaluationCardTab } from '../../../modules/evaluation-card/enums/EvaluationCardTab.enum';
import { InteractionType } from '../../../modules/interactions/enums/InteractionType.enum';
import { SearchMode } from '../../../modules/interactions/enums/SearchMode.enum';

export default {
	audit: 'Auditoría',
	scorecards: {
		scorecards: 'Hoja de puntuación | Hojas de puntuación',
		emptyWorkspace: 'Todavía no hay hojas de puntuación',
		usedScorecardCantEdit:
			'Esta hoja de puntuación tiene evaluaciones y no se puede editar. Ábrela y usa GUARDAR UNA COPIA para crear una copia.',
		usedScorecardCantDelete:
			'Esta hoja de puntuación está en uso y no se puede eliminar.',
		interactionType: 'Tipo de interacción',
		interactionTypes: {
			[ChannelType.Call]: 'Llamada',
			[ChannelType.Chat]: 'Chat',
			[ChannelType.Email]: 'Email',
		},
		noPositiveRequiredCriterion:
			'Añada al menos un criterio obligatorio con una puntuación máxima superior a 0.',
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
	evaluationCard: {
		tabs: {
			[EvaluationCardTab.Conversation]: 'Conversación',
			[EvaluationCardTab.Information]: 'Información',
			[EvaluationCardTab.ScreenRecording]: 'Grabación de pantalla',
		},
		evaluation: 'Evaluación',
		selectScorecard:
			'Seleccione una hoja de puntuación para iniciar la evaluación',
		skip: {
			action: 'Omitir',
			title: 'Omitir interacción',
			popupDescription:
				'La interacción se eliminará de su cola y se marcará como omitida.',
			reasonPlaceholder: '¿Por qué omite esta interacción?',
		},
		assignedTo: 'Asignado a',
		unavailable: {
			[InteractionStatus.Pending]: 'No puede evaluar esta interacción',
			[InteractionStatus.Skipped]: 'Esta interacción fue omitida',
		},
		date: 'Fecha',
		information: {
			unknown: 'Desconocido',
			postprocessing: 'Postprocesamiento',
			empty: 'Aún no hay información',
			csatComment: 'Comentario CSAT',
			answeredAt: 'Fecha de respuesta',
		},
		addComment: 'Añadir un comentario',
		clearSection: 'Borrar respuesta',
		writeComment: 'Escriba su comentario',
		criterionDescription: 'Descripción del criterio',
		changeScorecard: {
			action: 'Cambiar',
			title: 'Cambiar hoja de puntuación',
			popupDescription:
				'¿Desea cambiar la hoja de puntuación? Las respuestas de la hoja actual se borrarán. Esta acción no se puede deshacer.',
		},
		answerAllRequired: 'Responda a todos los criterios obligatorios',
		evaluationExists: {
			title: 'La evaluación ya existe',
			popupDescription:
				'Esta interacción ya ha sido evaluada. Otro usuario guardó una evaluación de esta interacción mientras usted trabajaba en ella. Sus cambios no se guardaron.',
		},
		queue: {
			position: '{n} de {m}',
			saveAndNext: 'Guardar y siguiente',
		},
		result: {
			mandatory: 'Obligatorio',
			optional: 'Opcional',
			selectYes: 'Seleccionar «Sí»',
			criticalViolations: 'Violaciones críticas',
			editedBy: 'Editado por',
			less: 'Menos',
		},
	},
	startPage: {
		interactions: {
			text: 'Busque llamadas, chats y correos electrónicos, asígnelos o evalúelos.',
		},
		scorecards: {
			text: 'Cree hojas de puntuación, defina el peso de los criterios y agrupe las preguntas.',
		},
	},
	objects: {
		criterion: 'Criterio | Criterios',
	},
};
