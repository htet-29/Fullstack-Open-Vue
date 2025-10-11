<script setup lang="ts">
const { name, exercises } = defineProps(['name', 'exercises']);
</script>

<template>
  <p class="lh-1 fw-medium fs-5 text-secondary">{{ name}} {{ exercises }}</p>
</template>
