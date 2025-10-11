<script setup lang="ts">
import TheContent from './TheContent.vue';
import TheHeader from './TheHeader.vue';
import TotalExercises from './TotalExercises.vue';

const { course } = defineProps(['course']);
</script>

<template>
  <TheHeader :title="course.name"/>
  <TheContent :parts="course.parts"/>
  <TotalExercises :parts="course.parts"/>
</template>

<style scoped></style>
