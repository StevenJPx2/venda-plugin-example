<script setup lang="ts">
import type { BlockProps } from '@venda/admin';

const props = defineProps<{
  props: BlockProps;
  setProps: (next: BlockProps) => void;
  readonly: boolean;
}>();
</script>

<template>
  <div class="flex items-center gap-2">
    <span class="text-xs font-medium text-muted">Aside</span>

    <UInput
      :model-value="String(props.props.title ?? '')"
      size="xs"
      placeholder="Title"
      aria-label="Aside title"
      :disabled="readonly"
      @update:model-value="
        value => props.setProps({ ...props.props, title: String(value) })
      "
    />
  </div>
</template>
