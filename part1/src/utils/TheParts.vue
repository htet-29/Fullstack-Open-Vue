<script setup lang="ts">
const props = defineProps(["part", "exercises"])
</script>

<template>
  <p>{{ part }} {{ exercises }}</p>
</template>
