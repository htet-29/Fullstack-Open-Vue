<script setup lang="ts">
import TheStatistics from '@/components/unicafe/TheStatistics.vue';
import TheButton from '@/utils/TheButton.vue';
import { computed, ref, watchEffect } from 'vue';
const good = ref(0);
const neutral = ref(0);
const bad = ref(0);
const all = ref(0);
const average = ref(0);
const positive = ref(0);

function getAverage() {
  const goodVal = good.value * 1;
  const neutralVal = neutral.value * 0;
  const badVal = bad.value * -1;
  return (goodVal + neutralVal + badVal) / (good.value + neutral.value + bad.value)
}

function getPositivePercent() {
  return (good.value / (good.value + neutral.value + bad.value)) * 100;
}

watchEffect(() => {
  all.value = good.value + neutral.value + bad.value;
  average.value = getAverage();
  positive.value = getPositivePercent();
})

const Average = computed(() => Number.isNaN(average.value) ? 0 : average.value );
const Positive = computed(() => Number.isNaN(positive.value) ? 0 : positive.value);
</script>

<template>
  <h1>give feedback</h1>
  <TheButton :text="'good'" @click="good++"/>
  <TheButton :text="'neutral'" @click="neutral++"/>
  <TheButton :text="'bad'" @click="bad++"/>
  <TheStatistics :good="good" :neutral="neutral" :bad="bad" :all="all" :average="Average" :positive="Positive"/>
</template>
