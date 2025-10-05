<script setup lang="ts">
import TheParts from '@/utils/TheParts.vue';

const props = defineProps(['parts'])
</script>

<template>
 <TheParts :part="parts[0].name" :exercises="parts[0].exercises"/>
 <TheParts :part="parts[1].name" :exercises="parts[1].exercises"/>
 <TheParts :part="parts[2].name" :exercises="parts[2].exercises"/>
</template>
