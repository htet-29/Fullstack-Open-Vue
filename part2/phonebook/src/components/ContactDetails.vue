<script setup lang="ts">
import { computed } from 'vue';
const { text, filter } = defineProps({
  text: {
    type: String,
    required: true,
  },
  number: {
    type: String,
    required: true,
  },
  filter: {
    type: String,
    default: '',
  }
})

const highlightedParts = computed(() => {
  if (!filter) {
    return [{ part: text, isMatch: false }];
  }

  const regex = new RegExp(`(${filter})`, 'gi');

  const parts = text.split(regex).filter(Boolean);
  console.log(parts);

  return parts.map(part => {
    const foundPart = { part, isMatch: part.toLowerCase() === filter.toLowerCase()}
    console.log(foundPart)
    return foundPart;
  });
});

</script>

<template>
  <div class="text-center mb-2">
    <span class="fw-medium">
      <template v-for="(item, index) in highlightedParts" :key="index">
        <span v-if="item.isMatch" class="text-info">{{ item.part }}</span>
        <template v-else>{{ item.part }}</template>
      </template>
      <span class="ms-3">{{ number }}</span>
    </span>
  </div>
</template>
