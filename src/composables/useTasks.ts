import { ref, watch } from 'vue'

// Les differents états possible d'une tache
export enum Status {
  TODO = 'To do',
  IN_PROGRESS = 'In progress',
  DONE = 'Done',
}

// Structure d'une tache
export interface Task {
  id: string
  title: string
  status: Status
}

// Composable pour gerer la liste des taches
export function useTasks() {
  // Liste reactive des taches (chargée depuis le localStorage)
  const tasks = ref<Task[]>(JSON.parse(localStorage.getItem('tasks') || '[]'))

  // Sauvegarde les taches dans le localstorage
  function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks.value))
  }

  // Ajoute une nouvelle tache
  function addTask(title: string) {
    if (!title.trim()) return
    tasks.value.push({
      id: crypto.randomUUID(),
      title,
      status: Status.TODO,
    })
    saveTasks()
  }

  // Supprime une tache par son id
  function removeTask(id: string) {
    tasks.value = tasks.value.filter((task) => task.id !== id)
    saveTasks()
  }

  // Met a jour le status d'une tache
  function updateStatus(id: string, status: Status) {
    const task = tasks.value.find((t) => t.id === id)
    if (task) {
      task.status = status
      saveTasks()
    }
  }

  // Sauvegarde auto a chaque modif
  watch(tasks, saveTasks, { deep: true })

  return { tasks, addTask, removeTask, updateStatus }
}
