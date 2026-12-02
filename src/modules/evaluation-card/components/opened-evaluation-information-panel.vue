<template>
  <wt-expansion-panel>
    <template #title>
      {{ title }}
    </template>
    <ul>
      <li
        v-for="(row, idx) of rows"
        :key="idx"
      >
        <div
          v-if="row.isAgent"
          class="opened-evaluation-information-panel__agent typo-body-1"
        >
          <wt-icon icon="agent" />
          <span class="opened-evaluation-information-panel__key">{{ row.key }}</span>
        </div>
        <div
          v-else
          class="opened-evaluation-information-panel__row typo-body-1"
        >
          <span class="opened-evaluation-information-panel__key">{{ row.key }}</span>
          <span class="opened-evaluation-information-panel__value">{{ row.value }}</span>
        </div>
        <wt-divider />
      </li>
    </ul>
  </wt-expansion-panel>
</template>

<script setup lang="ts">
import type { EvaluationCardInformationRow } from '../types/evaluationCardInformation';

defineProps<{
	title: string;
	rows: EvaluationCardInformationRow[];
}>();
</script>

<style scoped>
.opened-evaluation-information-panel__row,
.opened-evaluation-information-panel__agent {
  gap: var(--spacing-xs);
  padding: var(--spacing-xs);
}

.opened-evaluation-information-panel__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
}

.opened-evaluation-information-panel__agent {
  display: flex;
  align-items: center;
}

.opened-evaluation-information-panel__key,
.opened-evaluation-information-panel__value {
  min-width: 0;
  overflow-wrap: anywhere;
}
</style>
