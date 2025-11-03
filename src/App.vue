<script setup lang="ts">
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
import TaskForm from './components/TaskForm.vue'
import TaskList from './components/TaskList.vue'
import { useTasks } from './composables/useTasks'
import './assets/styles.css'

const { tasks, addTask, removeTask, updateStatus } = useTasks()
</script>

<template>
  <div class="app">
    <Header />

    <main class="container">
      <TaskForm @add-task="addTask" />
      <TaskList :tasks="tasks" @remove-task="removeTask" @update-status="updateStatus" />
    </main>

    <Footer />
  </div>
</template>
