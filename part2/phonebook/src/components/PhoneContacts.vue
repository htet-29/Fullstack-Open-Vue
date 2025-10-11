<script setup lang="ts">
import ContactDetails from './ContactDetails.vue';

const { persons, filter } = defineProps(['persons', 'filter']);


</script>

<template>
  <h2 class="text-center font-monospace mt-4">Numbers</h2>
  <ContactDetails v-for="person in persons" :key="person.id" :text="person.name" :number="person.number" :filter="filter"/>
</template>
