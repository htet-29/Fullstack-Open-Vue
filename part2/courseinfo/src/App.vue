<script setup lang="ts">
import { useCourseStore } from '#stores/courseStore.ts';
import TheCourse from '#components/TheCourse.vue';

const courseStore = useCourseStore();
</script>

<template>
  <div class="container p-3">
    <TheCourse v-for="course in courseStore.courses" :key="course.id" :course="course"/>
  </div>
</template>

<style scoped></style>
