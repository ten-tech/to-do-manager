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
