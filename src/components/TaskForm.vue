<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits<{
  (e: 'add-task', title: string): void
}>()

const title = ref('')
const error = ref('')

function submitTask() {
  if (!title.value.trim()) {
    error.value = 'Please enter a task title.'
    return
  }
  emit('add-task', title.value)
  title.value = ''
  error.value = ''
}
</script>

<template>
  <form @submit.prevent="submitTask">
    <input v-model="title" placeholder="Enter your task..." />
    <button type="submit">Add Task</button>
    <p v-if="error" style="color: red; font-size: 0.9rem">{{ error }}</p>
  </form>
</template>
