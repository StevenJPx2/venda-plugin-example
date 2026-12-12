<script setup lang="ts">
import type { EntryEdit } from '@venda/admin';
import type { CollectionSummary } from '@venda/contract';
import { computed } from 'vue';

const props = defineProps<{
  collection: CollectionSummary;
  edit: EntryEdit;
}>();

const filled = computed(
  () =>
    props.collection.fields.filter(field => {
      const value = props.edit.data[field.key];

      return value !== undefined && value !== null && value !== '';
    }).length
);
</script>

<template>
  <p class="text-sm text-muted">
    {{ filled }} of {{ collection.fields.length }}
  </p>
</template>
