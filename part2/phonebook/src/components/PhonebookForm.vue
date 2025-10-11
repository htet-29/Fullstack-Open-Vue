<script setup lang="ts">
import { ref } from 'vue';

const { addPerson } = defineProps(['addPerson']);
const name = ref('');
const number = ref('');
</script>

<template>
  <form>
    <div class="mb-3">
      <input type="text" class="form-control" v-model="name" placeholder="e.g Htet Hlaing Win">
    </div>
    <div class="mb-3">
      <input type="text" class="form-control" v-model="number" placeholder="012-2345-123456">
    </div>
    <button type="submit" class="btn btn-primary px-3 rounded" @click="addPerson(name, number)">add</button>
  </form>
</template>
