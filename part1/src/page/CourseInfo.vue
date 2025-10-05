<script setup lang="ts">
import TheContent from '@/components/courseInfo/TheContent.vue';
import TheHeader from '@/components/courseInfo/TheHeader.vue';
import TheTotal from '@/components/courseInfo/TheTotal.vue';

const title = 'Half Stack application development';
const parts = [
  {
    name: 'Fundamentals of React',
    exercises: 10,
  },
  {
    name:'Using props to pass data',
    exercises: 7,
  },
  {
    name: 'State of a component',
    exercises: 14,
  },
];
</script>

<template>
  <div>
    <TheHeader :title="title"/>
    <TheContent :parts="parts"/>
    <TheTotal :parts="parts"/>
  </div>
</template>

