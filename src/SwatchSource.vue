<script setup lang="ts">
import { useAdmin } from '@venda/admin';
import { shallowRef } from 'vue';

// A media source: a square of one colour, drawn here as an SVG and uploaded.
const props = defineProps<{ folder: string }>();
const emit = defineEmits<{ added: [] }>();
const admin = useAdmin();
const color = shallowRef('#3b82f6');
const busy = shallowRef(false);

async function add() {
  busy.value = true;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><rect width="512" height="512" fill="${color.value}"/></svg>`;

  try {
    await admin.request(
      admin.api.media.upload({
        query: {
          name: `swatch-${color.value.slice(1)}.svg`,
          type: 'image/svg+xml',
          folder: props.folder || undefined
        },
        payload: new TextEncoder().encode(svg)
      })
    );
    emit('added');
  } finally {
    busy.value = false;
  }
}
</script>

<template>
  <form class="grid gap-4" @submit.prevent="add">
    <UFormField label="Colour">
      <input v-model="color" type="color" class="h-10 w-20" />
    </UFormField>

    <div class="flex justify-end">
      <UButton type="submit" label="Add swatch" :loading="busy" />
    </div>
  </form>
</template>
