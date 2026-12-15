<template>
  <section
    class="opened-evaluation-conversation"
    :class="{ 'opened-evaluation-conversation--chat': isChat }"
  >
    <header class="opened-evaluation-conversation__header">
      <slot name="tabs" />
      <slot name="panel-toggle" />
    </header>
    <evaluation-card-chips
      v-if="interaction"
      :interaction="interaction"
    />
    <evaluation-card-call-conversation
      v-if="interaction?.call"
      :call="interaction.call"
      @reload="emit('reload')"
    />
    <evaluation-card-chat-conversation
      v-if="isChat"
      :thread-id="interaction.parentId"
    />
  </section>
</template>

<script setup lang="ts">
import { ChannelType } from '@webitel/api-services/enums';
import { computed } from 'vue';

import { InteractionType } from '../../interactions/enums/InteractionType.enum';
import type { InteractionResponseItem } from '../../interactions/types/interaction';
import EvaluationCardCallConversation from './evaluation-card-call-conversation.vue';
import EvaluationCardChatConversation from './evaluation-card-chat-conversation.vue';
import EvaluationCardChips from './evaluation-card-chips.vue';

const props = defineProps<{
	interaction: InteractionResponseItem | null;
}>();

const emit = defineEmits<{
	reload: [];
}>();

const isChat = computed(
	() => props.interaction?.type === InteractionType[ChannelType.Chat],
);
</script>

<style scoped>
.opened-evaluation-conversation {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.opened-evaluation-conversation--chat {
  height: 100%;
}

.opened-evaluation-conversation__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-xs);
}
</style>
