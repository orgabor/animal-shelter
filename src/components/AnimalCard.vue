<script setup lang="ts">
import { computed } from 'vue'
import type { Animal } from '../types/Animal'

const props = defineProps<{
  animal: Animal
}>()

const emit = defineEmits<{
  delete: [id: number]
}>()

const intakeDate = computed(() => {
  return new Date(props.animal.intakeDate).toLocaleDateString()
})

const healthStatusClasses = computed(() => {
  const classes = {
    'healthy': 'bg-green-100 text-green-800',
    'under-treatment': 'bg-yellow-100 text-yellow-800',
    'needs-checkup': 'bg-red-100 text-red-800'
  }
  return classes[props.animal.healthStatus]
})

const formatHealthStatus = (status: string): string => {
  return status.split('-').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(' ')
}

const capitalizeFirst = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

const ageDisplay = computed(() => {
  return props.animal.age === 'Unknown' ? 'Unknown' : `${props.animal.age} years`
})
</script>

<template>
  <div class="border-2 border-gray-200 rounded-lg p-5 hover:border-indigo-500 hover:shadow-lg transition">
    <div class="flex gap-4 mb-4">
      <img 
        v-if="animal.photo" 
        :src="animal.photo" 
        :alt="animal.name"
        class="w-24 h-24 object-cover rounded-lg"
      />
      <div class="flex-1">
        <div class="flex justify-between items-start mb-2">
          <div>
            <div class="text-xl font-bold text-gray-800 mb-1">{{ animal.name }}</div>
            <span class="inline-block bg-indigo-100 text-indigo-700 px-3 py-1 rounded text-sm font-semibold capitalize">
              {{ animal.species }}
            </span>
          </div>
          <button 
            @click="emit('delete', animal.id)"
            class="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded text-sm transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
    
    <div class="grid grid-cols-2 gap-3 mb-3">
      <div>
        <div class="text-xs text-gray-500">Breed</div>
        <div class="text-sm font-medium text-gray-800">{{ animal.breed }}</div>
      </div>
      <div>
        <div class="text-xs text-gray-500">Age</div>
        <div class="text-sm font-medium text-gray-800">{{ ageDisplay }}</div>
      </div>
      <div>
        <div class="text-xs text-gray-500">Gender</div>
        <div class="text-sm font-medium text-gray-800">{{ capitalizeFirst(animal.gender) }}</div>
      </div>
      <div>
        <div class="text-xs text-gray-500">Color</div>
        <div class="text-sm font-medium text-gray-800">{{ animal.color }}</div>
      </div>
      <div>
        <div class="text-xs text-gray-500">Intake Date</div>
        <div class="text-sm font-medium text-gray-800">{{ intakeDate }}</div>
      </div>
      <div>
        <div class="text-xs text-gray-500">Health</div>
        <div class="text-sm font-medium">
          <span :class="['inline-block px-2 py-1 rounded text-xs font-medium', healthStatusClasses]">
            {{ formatHealthStatus(animal.healthStatus) }}
          </span>
        </div>
      </div>
    </div>
    
    <div v-if="animal.vaccinated || animal.spayedNeutered" class="mt-3">
      <div class="flex gap-2 mb-2">
        <span v-if="animal.vaccinated" class="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
          Vaccinated
        </span>
        <span v-if="animal.spayedNeutered" class="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
          Spayed/Neutered
        </span>
      </div>
      <div v-if="animal.vaccinated && animal.vaccines.length > 0" class="mt-2">
        <div class="text-xs text-gray-500 mb-1">Vaccines:</div>
        <div class="flex flex-wrap gap-1">
          <span 
            v-for="(vaccine, index) in animal.vaccines" 
            :key="index"
            class="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-medium"
          >
            {{ vaccine }}
          </span>
        </div>
      </div>
    </div>
    
    <div v-if="animal.notes" class="mt-3 pt-3 border-t border-gray-200 text-sm text-gray-600 italic">
      {{ animal.notes }}
    </div>
  </div>
</template>
