<script setup lang="ts">
import { ref, onMounted } from 'vue'
import type { Animal } from '../types/Animal'
import VueTailwindDatepicker from 'vue-tailwind-datepicker'

const emit = defineEmits<{
  addAnimal: [animal: Animal]
}>()
const today = new Date().toISOString().split('T')[0];

const formData = ref({
  name: '',
  species: '',
  breed: '',
  age: '',
  gender: '',
  color: '',
  intakeDate: '',
  healthStatus: 'healthy' as 'healthy' | 'under-treatment' | 'needs-checkup',
  notes: '',
  vaccinated: false,
  vaccines: [] as string[],
  vaccineInput: '',
  spayedNeutered: false,
  photo: null as File | null,
  photoPreview: '' as string
})

onMounted(() => {
  // Set today's date as default
  
  formData.value.intakeDate = today!
})

const addVaccine = () => {
  if (formData.value.vaccineInput.trim()) {
    formData.value.vaccines.push(formData.value.vaccineInput.trim())
    formData.value.vaccineInput = ''
  }
}

const removeVaccine = (index: number) => {
  formData.value.vaccines.splice(index, 1)
}

const handlePhotoChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (file) {
    formData.value.photo = file
    const reader = new FileReader()
    reader.onload = (e) => {
      formData.value.photoPreview = e.target?.result as string
    }
    reader.readAsDataURL(file)
  }
}

const handleSubmit = () => {
  const animal: Animal = {
    id: Date.now(),
    name: formData.value.name,
    species: formData.value.species,
    breed: formData.value.breed || 'Not specified',
    age: formData.value.age || 'Unknown',
    gender: formData.value.gender || 'Unknown',
    color: formData.value.color || 'Not specified',
    intakeDate: formData.value.intakeDate,
    healthStatus: formData.value.healthStatus,
    notes: formData.value.notes,
    vaccinated: formData.value.vaccinated,
    vaccines: formData.value.vaccines,
    spayedNeutered: formData.value.spayedNeutered,
    photo: formData.value.photoPreview
  }

  emit('addAnimal', animal)

  // Reset form
  formData.value = {
    name: '',
    species: '',
    breed: '',
    age: '',
    gender: '',
    color: '',
    intakeDate: today!,
    healthStatus: 'healthy',
    notes: '',
    vaccinated: false,
    vaccines: [],
    vaccineInput: '',
    spayedNeutered: false,
    photo: null,
    photoPreview: ''
  }
}
</script>

<template>
  <section class="bg-white rounded-xl p-8 shadow-2xl">
    <h2 class="text-2xl font-bold text-gray-800 mb-6">Add New Animal</h2>
    <form @submit.prevent="handleSubmit" class="space-y-5">
      <div>
        <label for="name" class="block text-sm font-medium text-gray-700 mb-2">Name *</label>
        <input 
          v-model="formData.name"
          type="text" 
          id="name" 
          required 
          class="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition"
        >
      </div>

      <div>
        <label for="species" class="block text-sm font-medium text-gray-700 mb-2">Species *</label>
        <select 
          v-model="formData.species"
          id="species" 
          required 
          class="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition"
        >
          <option value="">Select species</option>
          <option value="dog">Dog</option>
          <option value="cat">Cat</option>
          <option value="rabbit">Rabbit</option>
          <option value="bird">Bird</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div>
        <label for="breed" class="block text-sm font-medium text-gray-700 mb-2">Breed</label>
        <input 
          v-model="formData.breed"
          type="text" 
          id="breed" 
          class="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition"
        >
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div>
          <label for="age" class="block text-sm font-medium text-gray-700 mb-2">Age (years)</label>
          <input 
            v-model="formData.age"
            type="number" 
            id="age" 
            min="0" 
            step="0.5" 
            class="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition"
          >
        </div>

        <div>
          <label for="gender" class="block text-sm font-medium text-gray-700 mb-2">Gender</label>
          <select 
            v-model="formData.gender"
            id="gender" 
            class="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition"
          >
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="unknown">Unknown</option>
          </select>
        </div>
      </div>

      <div>
        <label for="color" class="block text-sm font-medium text-gray-700 mb-2">Color/Markings</label>
        <input 
          v-model="formData.color"
          type="text" 
          id="color" 
          class="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition"
        >
      </div>

      <div>
        <label for="intakeDate" class="block text-sm font-medium text-gray-700 mb-2">Intake Date *</label>
        <vue-tailwind-datepicker
          v-model="formData.intakeDate"
          as-single
          :formatter="{ date: 'YYYY-MM-DD', month: 'MMM' }"
          input-classes="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition"
          placeholder="Select intake date"
        />
      </div>

      <div>
        <label for="healthStatus" class="block text-sm font-medium text-gray-700 mb-2">Health Status</label>
        <select 
          v-model="formData.healthStatus"
          id="healthStatus" 
          class="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition"
        >
          <option value="healthy">Healthy</option>
          <option value="under-treatment">Under Treatment</option>
          <option value="needs-checkup">Needs Checkup</option>
        </select>
      </div>

      <div>
        <label for="notes" class="block text-sm font-medium text-gray-700 mb-2">Notes</label>
        <textarea 
          v-model="formData.notes"
          id="notes" 
          rows="3" 
          class="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition resize-y"
        ></textarea>
      </div>

      <div>
        <label for="photo" class="block text-sm font-medium text-gray-700 mb-2">Photo</label>
        <input 
          @change="handlePhotoChange"
          type="file" 
          id="photo"
          accept="image/*"
          class="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
        >
        <div v-if="formData.photoPreview" class="mt-3">
          <img :src="formData.photoPreview" alt="Preview" class="w-32 h-32 object-cover rounded-lg" />
        </div>
      </div>

      <div class="flex gap-5">
        <label class="flex items-center gap-2 cursor-pointer">
          <input 
            v-model="formData.vaccinated"
            type="checkbox" 
            class="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
          >
          <span class="text-sm font-medium text-gray-700">Vaccinated</span>
        </label>
        <label class="flex items-center gap-2 cursor-pointer">
          <input 
            v-model="formData.spayedNeutered"
            type="checkbox" 
            class="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
          >
          <span class="text-sm font-medium text-gray-700">Spayed/Neutered</span>
        </label>
      </div>

      <div v-if="formData.vaccinated" class="space-y-3">
        <label class="block text-sm font-medium text-gray-700">Vaccines</label>
        <div class="flex gap-2">
          <input 
            v-model="formData.vaccineInput"
            type="text" 
            placeholder="Enter vaccine name"
            @keyup.enter="addVaccine"
            class="flex-1 px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition"
          >
          <button 
            type="button"
            @click="addVaccine"
            class="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg transition"
          >
            Add
          </button>
        </div>
        <div v-if="formData.vaccines.length > 0" class="flex flex-wrap gap-2">
          <span 
            v-for="(vaccine, index) in formData.vaccines" 
            :key="index"
            class="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2"
          >
            {{ vaccine }}
            <button 
              type="button"
              @click="removeVaccine(index)"
              class="text-green-600 hover:text-green-800"
            >
              ×
            </button>
          </span>
        </div>
      </div>

      <button 
        type="submit" 
        class="w-full bg-linear-to-r from-indigo-500 to-purple-600 text-white font-semibold py-3 rounded-lg hover:shadow-lg hover:-translate-y-0.5 transition transform"
      >
        Add Animal
      </button>
    </form>
  </section>
</template>
