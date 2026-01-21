<script setup lang="ts">
import { computed } from 'vue'
import type { Animal } from '../types/Animal'
import AnimalCard from './AnimalCard.vue'

const props = defineProps<{
  animals: Animal[]
}>()

const emit = defineEmits<{
  deleteAnimal: [id: number]
}>()

const animalCount = computed(() => {
  const count = props.animals.length
  return `${count} animal${count !== 1 ? 's' : ''}`
})

const handleDelete = (id: number) => {
  if (confirm('Are you sure you want to delete this animal record?')) {
    emit('deleteAnimal', id)
  }
}
</script>

<template>
  <section class="bg-white rounded-xl p-8 shadow-2xl">
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold text-gray-800">Animal Records</h2>
      <span class="bg-indigo-500 text-white px-4 py-1.5 rounded-full text-sm font-semibold">
        {{ animalCount }}
      </span>
    </div>
    <div class="space-y-4">
      <p v-if="animals.length === 0" class="text-center text-gray-400 italic py-10">
        No animals recorded yet. Add your first animal above!
      </p>
      <AnimalCard 
        v-for="animal in animals" 
        :key="animal.id" 
        :animal="animal"
        @delete="handleDelete"
      />
    </div>
  </section>
</template>
