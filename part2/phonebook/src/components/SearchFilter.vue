<script setup lang="ts">
const filteredName = defineModel();
</script>

<template>
  <form>
    <div class="mb-3 d-flex align-items-center gap-2">
      <label class="form-label flex-shrink-0" for="searchField">Filter by name</label>
      <input type="search" class="form-control" id="searchField" v-model="filteredName">
    </div>
  </form>
</template>
