<template>
  <chat-history
    class="evaluation-card-chat-conversation"
    :thread="{ id: threadId }"
    :messages="messages"
    :mode="isAwaiting ? ChatThreadMode.Awaiting : ChatThreadMode.Readonly"
    :has-more="!!nextCursorId"
    :on-load-more="loadMessages"
    self-member-id=""
  />
</template>

<script setup lang="ts">
import type { MessageModel } from '@webitel/ui-chats/v2';
import { ChatHistory, ChatThreadMode } from '@webitel/ui-chats/v2';
import { computed, ref } from 'vue';

import ChatThreadsAPIRepository from '../api/ChatThreadsAPIRepository';
import { ChatSystemMessageType } from '../enums/ChatSystemMessageType.enum';

defineOptions({
	components: {
		ChatHistory,
	},
});

const props = defineProps<{
	threadId: string;
}>();
const messages = ref<MessageModel[]>([]);
const nextCursorId = ref<string>();

const isAwaiting = computed(
	() =>
		!messages.value.some(({ system }) =>
			[
				ChatSystemMessageType.Accepted,
				ChatSystemMessageType.Closed,
			].includes(system?.type),
		),
);

const loadMessages = async () => {
	const { items = [], nextCursor } =
		await ChatThreadsAPIRepository.getThreadMessages(
			props.threadId,
			nextCursorId.value,
		);
	messages.value = [
		...items.toReversed(),
		...messages.value,
	];
	nextCursorId.value = nextCursor?.id;
};

loadMessages();
</script>

<style scoped>
.evaluation-card-chat-conversation {
  flex: 1 1 0;
  min-height: 0;
}
</style>
