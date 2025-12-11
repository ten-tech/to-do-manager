<script setup lang="ts">
import { ref } from 'vue'

// Définition de l'événement émis vers le composant parent
// Permet d'envoyer le titre de la tâche au composant parent
const emit = defineEmits<{
  (e: 'add-task', title: string): void
}>()

// État réactif pour le titre de la tâche
const title = ref('')
// État réactif pour les messages d'erreur
const error = ref('')

// Fonction de soumission du formulaire
function submitTask() {
  // Validation : vérifier que le titre n'est pas vide
  if (!title.value.trim()) {
    error.value = 'Please enter a task title.'
    return
  }
  // Émettre l'événement avec le titre de la tâche
  emit('add-task', title.value)
  // Réinitialiser le formulaire après soumission
  title.value = ''
  error.value = ''
}
</script>

<template>
  <!-- Formulaire avec prévention du rechargement de la page -->
  <form @submit.prevent="submitTask">
    <!-- Champ de saisie lié à la variable title via v-model -->
    <input v-model="title" placeholder="Enter your task..." />
    <!-- Bouton de soumission du formulaire -->
    <button type="submit">Add Task</button>
    <!-- Message d'erreur affiché conditionnellement -->
    <p v-if="error" style="color: red; font-size: 0.9rem">{{ error }}</p>
  </form>
</template>
