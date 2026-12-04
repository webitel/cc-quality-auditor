import { ChannelType } from '@webitel/api-services/enums';
import { z } from 'zod';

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
	removePending: z.boolean().optional(),
});
