<script setup lang="ts">
const props = defineProps(['parts'])
const total = props.parts[0].exercises + props.parts[1].exercises + props.parts[2].exercises;
</script>

<template>
  <p>Number of Exercises {{ total }}</p>
</template>
