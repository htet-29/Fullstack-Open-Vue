<script setup lang="ts">
import PhonebookForm from '#components/PhonebookForm.vue';
import PhoneContacts from '#components/PhoneContacts.vue';
import SearchFilter from '#components/SearchFilter.vue';
import { usePhonebookStore } from '#stores/phonebook.ts';
import { computed, ref } from 'vue';

const phonebookStore = usePhonebookStore();
const filterSearch = ref('');

const filteredPersons = computed(() => phonebookStore.persons.filter(p =>
  p.name.toLowerCase().includes(filterSearch.value.toLowerCase())
));

</script>

<template>
  <div class="container p-2">
    <h1 class="fs-1 text-center font-monospace mb-3">Phonebook</h1>
    <SearchFilter v-model="filterSearch"/>
    <PhonebookForm :add-person="phonebookStore.addPerson"/>
    <PhoneContacts :persons="filteredPersons" :filter="filterSearch"/>
  </div>
</template>

<style scoped></style>
