<script setup lang="ts">
import { ref } from 'vue'
import type { Task, Status } from '../composables/useTasks'

const props = defineProps<{
  task: Task
}>()

const emit = defineEmits<{
  (e: 'update-status', id: string, status: Status): void
  (e: 'remove-task', id: string): void
}>()

const localStatus = ref(props.task.status)

function onChangeStatus() {
  emit('update-status', props.task.id, localStatus.value as Status)
}

function onRemove() {
  emit('remove-task', props.task.id)
}
</script>

<template>
  <li class="task-item">
    <div class="left">
      <strong>{{ task.title }}</strong>
      <select v-model="localStatus" @change="onChangeStatus" aria-label="Change status">
        <option value="to do">to do</option>
        <option value="in progress">in progress</option>
        <option value="done">done</option>
      </select>
    </div>
    <div class="right">
      <button @click="onRemove">Delete</button>
    </div>
  </li>
</template>
