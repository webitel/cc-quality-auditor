import { ChannelType } from '@webitel/api-services/enums';
import { z } from 'zod';

import { PlanDueInUnit } from '../enums/PlanDueInUnit.enum';
import { PlanVolume } from '../enums/PlanVolume.enum';

export const planSchema = z.object({
	name: z.string().min(1),
	description: z.string().optional(),
	interactionTypes: z
		.array(
			z.enum([
				ChannelType.Call,
				ChannelType.Chat,
				ChannelType.Email,
			]),
		)
		.min(1)
		.default([]),
	priority: z.number().int().min(0).default(0),
	enabled: z.boolean().default(false),
	conditions: z
		.array(
			z.object({
				field: z.string(),
				value: z.unknown(),
			}),
		)
		.min(1)
		.default([]),
	evaluators: z
		.array(
			z.object({
				id: z.string(),
				name: z.string(),
				type: z.enum([
					'user',
					'team',
				]),
			}),
		)
		.min(1)
		.default([]),
	volume: z.enum(PlanVolume).default(PlanVolume.All),
	percent: z.number().int().min(1).max(99).default(10),
	dueIn: z.number().int().min(1).nullable().default(2),
	dueInUnit: z.enum(PlanDueInUnit).default(PlanDueInUnit.Days),
	scorecard: z.object({
		id: z.union([
			z.string(),
			z.number(),
		]),
		name: z.string(),
	}),
	allowChangeScorecard: z.boolean().default(false),
	transcribeCalls: z.boolean().default(false),
	removePending: z.boolean().optional(),
});
