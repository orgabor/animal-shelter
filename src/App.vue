<script setup lang="ts">
import { ref } from 'vue'
import type { Animal } from './types/Animal'
import AnimalForm from './components/AnimalForm.vue'
import AnimalList from './components/AnimalList.vue'
import Notification from './components/Notification.vue'

const animals = ref<Animal[]>([])
const notificationMessage = ref<string>('')
const showNotification = ref<boolean>(false)

const addAnimal = (animal: Animal) => {
  animals.value.push(animal)
  triggerNotification('Animal added successfully!')
}

const deleteAnimal = (id: number) => {
  animals.value = animals.value.filter(animal => animal.id !== id)
  triggerNotification('Animal record deleted')
}

const triggerNotification = (message: string) => {
  notificationMessage.value = message
  showNotification.value = true
  setTimeout(() => {
    showNotification.value = false
  }, 2500)
}
</script>

<template>
  <div class="bg-gradient-to-br from-indigo-500 via-purple-600 to-purple-700 min-h-screen p-5">
    <div class="max-w-7xl mx-auto">
      <header class="text-center text-white mb-10">
        <h1 class="text-5xl font-bold mb-3">🐾 Animal Shelter Management</h1>
        <p class="text-xl opacity-90">Record and track animals in our care</p>
      </header>

      <main class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <AnimalForm @add-animal="addAnimal" />
        <AnimalList :animals="animals" @delete-animal="deleteAnimal" />
      </main>
    </div>

    <Notification 
      :message="notificationMessage" 
      :show="showNotification" 
    />
  </div>
</template>
