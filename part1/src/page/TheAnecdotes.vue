<script setup lang="ts">
import { computed, ref } from 'vue';

const anecdotes = [
  'If it hurts, do it more often.',
  'Adding manpower to a late software project makes it later!',
  'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
  'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
  'Premature optimization is the root of all evil.',
  'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
  'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
  'The only way to go fast, is to go well.'
];

const selected = ref(0);
const votes = ref<number[]>(Array(anecdotes.length).fill(0))

function generateRandom() {
  const min = 0
  const max = anecdotes.length - 1;
  const size = (max - min + 1)
  const random = Math.floor(Math.random() * size) + min;
  selected.value = random;
}

function giveVote() {
  votes.value[selected.value]! += 1;
}

const selectedVote = computed(() => votes.value[selected.value] || 0)

const pickMostVotes = computed(() => {
  const max = Math.max(...votes.value)
  const index = votes.value.indexOf(max)
  const mostVoted = anecdotes[index]
  return mostVoted
})

const mostVotedCount = computed(() => {
  return votes.value[anecdotes.indexOf(pickMostVotes.value!)]
})
</script>

<template>
  <p>{{ anecdotes[selected] }}</p>
  <p>has {{ selectedVote }} votes</p>
  <button @click="giveVote">vote</button>
  <button @click="generateRandom">next anecodte</button>
  <h2>most voted anecdotes</h2>
  <p>{{ pickMostVotes }}</p>
  <p>has {{ mostVotedCount }} votes</p>
</template>
