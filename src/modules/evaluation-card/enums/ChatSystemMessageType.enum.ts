export const ChatSystemMessageType = {
	Started: 'thread_started',
	Accepted: 'thread_accepted',
	Transferred: 'transferred',
	Closed: 'thread_closed',
} as const;

export type ChatSystemMessageType =
	(typeof ChatSystemMessageType)[keyof typeof ChatSystemMessageType];
