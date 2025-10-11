<script setup lang="ts">
import { computed } from 'vue';

const { parts } = defineProps(['parts']);

const totalExercises = computed(() =>
  parts.reduce((s, p) => s + p.exercises, 0)
);
</script>

<template>
  <p class="fw-bold fs-4">total of {{ totalExercises }} exercises</p>
</template>
