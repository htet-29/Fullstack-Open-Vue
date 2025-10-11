<script setup lang="ts">
const props = defineProps(['title']);
</script>

<template>
  <h1 class="mb-3 display-5 font-monospace lh-base text-capitalize text-success">{{ props.title }}</h1>
</template>


