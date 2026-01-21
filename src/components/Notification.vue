<script setup lang="ts">
defineProps<{
  message: string
  show: boolean
}>()
</script>

<template>
  <Transition name="slide">
    <div 
      v-if="show"
      class="fixed top-5 right-5 bg-green-500 text-white px-6 py-4 rounded-lg shadow-lg z-50"
    >
      {{ message }}
    </div>
  </Transition>
</template>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}

.slide-enter-from {
  transform: translateX(400px);
  opacity: 0;
}

.slide-leave-to {
  transform: translateX(400px);
  opacity: 0;
}
</style>
