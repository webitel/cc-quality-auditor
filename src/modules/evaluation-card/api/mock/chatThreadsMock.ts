import { ChannelType } from '@webitel/api-services/enums';
import type {
	WebitelImApiGatewayV1HistoryMessage,
	WebitelImApiGatewayV1Thread,
	WebitelImApiGatewayV1ThreadMember,
} from '@webitel/api-services/gen-wire/models';

import { interactionsMock } from '../../../interactions/api/mock/interactionsMock';
import { InteractionType } from '../../../interactions/enums/InteractionType.enum';
import { ChatSystemMessageType } from '../../enums/ChatSystemMessageType.enum';

const second = 1000;
const minute = 60 * second;

const ChatVariant = {
	Closed: 0,
	Transferred: 1,
	NotAccepted: 2,
	Attachments: 3,
	Long: 4,
} as const;

const getMember = (
	id: string,
	contact: WebitelImApiGatewayV1ThreadMember['contact'],
): WebitelImApiGatewayV1ThreadMember => ({
	id,
	contact: {
		id,
		...contact,
	},
});

const clientPhrases = [
	'Hello, I have a question about my order',
	'It was supposed to arrive yesterday',
	'Order number is 12345',
	'Thank you!',
];

const operatorPhrases = [
	'Hello! Let me check it for you',
	'Your order is on the way, it will arrive tomorrow',
	'Anything else I can help with?',
	'Have a nice day!',
];

const chats = interactionsMock.filter(
	({ type }) => type === InteractionType[ChannelType.Chat],
);

export const chatThreadsMock = chats.map((interaction, index) => {
	const variant = index % Object.keys(ChatVariant).length;
	const createdAt = Number(interaction.created_at);

	const client = getMember(`client-${interaction.id}`, {
		type: interaction.from?.type,
		name: interaction.from?.name,
		username: interaction.from?.number,
	});
	const bot = getMember(`bot-${interaction.id}`, {
		type: 'bot',
		name: interaction.source?.name,
		is_bot: true,
	});
	const operator =
		interaction.agent &&
		getMember(`operator-${interaction.agent.id}`, {
			type: 'webitel',
			name: interaction.agent.name,
		});
	const secondOperator =
		variant === ChatVariant.Transferred &&
		getMember('operator-transfer', {
			type: 'webitel',
			name: 'Agent Transfer',
		});

	const members = [
		client,
		bot,
		operator,
		secondOperator,
	].filter(Boolean) as WebitelImApiGatewayV1ThreadMember[];

	const messages: WebitelImApiGatewayV1HistoryMessage[] = [];

	const addMessage = (
		sender: WebitelImApiGatewayV1ThreadMember,
		message: Partial<WebitelImApiGatewayV1HistoryMessage>,
	) => {
		const seq = messages.length + 1;
		messages.push({
			id: `${interaction.id}-message-${seq}`,
			thread_id: interaction.id,
			seq: String(seq),
			created_at: String(createdAt + seq * 20 * second),
			sender,
			...message,
		});
	};

	const addSystem = (
		sender: WebitelImApiGatewayV1ThreadMember,
		type: ChatSystemMessageType,
		metadata?: Record<string, string>,
	) =>
		addMessage(sender, {
			system: {
				type,
				metadata,
			},
		});

	const addDialog = (
		agent: WebitelImApiGatewayV1ThreadMember,
		phrases = clientPhrases.length,
	) =>
		Array.from({
			length: phrases,
		}).forEach((_, phrase) => {
			addMessage(client, {
				body: clientPhrases[phrase % clientPhrases.length],
			});
			addMessage(agent, {
				body: operatorPhrases[phrase % operatorPhrases.length],
			});
		});

	addSystem(client, ChatSystemMessageType.Started);
	addMessage(client, {
		body: clientPhrases[0],
	});
	addMessage(bot, {
		body: 'Please wait, an operator will answer you soon',
	});

	if (variant !== ChatVariant.NotAccepted) {
		const agent = operator || bot;
		if (operator) addSystem(operator, ChatSystemMessageType.Accepted);

		if (variant === ChatVariant.Long) {
			addDialog(agent, 20);
		} else {
			addDialog(agent, 2);
		}

		if (variant === ChatVariant.Attachments) {
			addMessage(client, {
				images: [
					{
						id: `${interaction.id}-image`,
						mime: 'image/png',
						url: `${window.location.origin}${import.meta.env.BASE_URL}/pwa-512x512.png`,
					},
				],
			});
			addMessage(agent, {
				body: 'Here is your invoice',
				documents: [
					{
						id: `${interaction.id}-document`,
						name: 'invoice.pdf',
						mime: 'application/pdf',
						size: '24576',
						url: `${window.location.origin}${import.meta.env.BASE_URL}/favicon.ico`,
					},
				],
			});
		}

		if (secondOperator) {
			addSystem(agent, ChatSystemMessageType.Transferred, {
				new_member_id: secondOperator.id,
			});
			addDialog(secondOperator, 2);
		}

		addSystem(secondOperator || agent, ChatSystemMessageType.Closed);
	} else {
		addMessage(client, {
			body: clientPhrases[1],
		});
	}

	const thread: WebitelImApiGatewayV1Thread = {
		id: interaction.id,
		subject: interaction.from?.name,
		created_at: String(createdAt),
		updated_at: String(createdAt + messages.length * 20 * second + minute),
		members,
	};

	return {
		thread,
		messages,
	};
});
