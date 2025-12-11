<script setup lang="ts">
import { Status, type Task } from '../composables/useTasks'

defineProps<{
  tasks: Task[]
}>()

const emit = defineEmits<{
  (e: 'remove-task', id: string): void
  (e: 'update-status', id: string, status: Status): void
}>()
</script>

<template>
  <div>
    <div
      v-for="task in tasks"
      :key="task.id"
      class="task"
      :class="{ done: task.status === Status.DONE }"
    >
      <span>{{ task.title }}</span>
      <div>
        <select
          class="status-select"
          v-model="task.status"
          @change="emit('update-status', task.id, task.status)"
        >
          <option value="to do">To Do</option>
          <option value="in progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <button @click="emit('remove-task', task.id)">🗑</button>
      </div>
    </div>
  </div>
</template>
