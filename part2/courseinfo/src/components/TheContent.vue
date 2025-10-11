<script setup lang="ts">
import CourseParts from '#utils/CourseParts.vue';

const { parts } = defineProps(['parts']);
</script>

<template>
 <CourseParts v-for="part in parts" :key="part.id" :name="part.name" :exercises="part.exercises"/>
</template>
