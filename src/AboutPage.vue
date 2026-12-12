<script setup lang="ts">
import { useAdminRegistry } from '@venda/admin';

const registry = useAdminRegistry();
</script>

<template>
  <AdminScreenHeader title="Example plugin" />

  <p class="text-sm text-muted">
    This page, the Copy slug action, the Fields filled panel and the Aside
    block come from venda-plugin-example. The admin has
    {{ registry.pages.length }} pages and {{ registry.blocks.length }} blocks.
  </p>
</template>
