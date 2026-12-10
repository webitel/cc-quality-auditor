import { InteractionType } from '../../../modules/scorecards/enums/InteractionType.enum';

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
			[InteractionType.CALL]: 'Llamada',
			[InteractionType.CHAT]: 'Chat',
			[InteractionType.EMAIL]: 'Email',
		},
		noPositiveRequiredCriterion:
			'Añada al menos un criterio obligatorio con una puntuación máxima superior a 0.',
	},
	startPage: {
		scorecards: {
			text: 'Cree hojas de puntuación, defina el peso de los criterios y agrupe las preguntas.',
		},
	},
	objects: {
		criterion: 'Criterio | Criterios',
	},
};
