<template>
  <div class="empty-state p-text-center" role="status" aria-live="polite">
    <i class="empty-state__icon pi pi-box" style="font-size:3rem" aria-hidden="true"></i>
    <h3 class="empty-state__title">No hay productos disponibles</h3>
    <p class="empty-state__message">Intenta otro filtro o añade nuevos productos.</p>
  </div>
</template>

<script setup>
</script>

<style lang="scss" scoped>
@use './EmptyState.scss';
</style>

