<script setup>
import SearchInput from '@/components/SearchInput.vue'
import WeatherCard from '../components/WeatherCard.vue'
import BorderLine from '../components/BorderLine.vue'

const props = defineProps({
  places: Array,
  selectedPlace: Object,
  savedPlaces: Array,
})

const isPlaceSaved = (place) => {
  return props.savedPlaces.some(
    (p) => p.location.lat === place.location.lat && p.location.lon === place.location.lon,
  )
}

const emit = defineEmits(['place-data', 'delete-place', 'save-place'])
</script>

<template>
  <main class="grid w-full gap-4 p-6 px-10 bg-[#FFFCF0]">
    <!-- Heading and Date -->
    <!-- Heading and Date -->
    <div class="flex flex-col gap-2 mb-4">
      <h1 class="text-4xl font-bold text-[#59420C]">Today's weather</h1>

      <div class="text-sm text-[#92701E]">
        {{
          new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })
        }}
      </div>
    </div>

    <!-- Searc Field -->
    <div class="w-full max-w-xl mb-10">
      <SearchInput @place-data="emit('place-data', $event)" />
    </div>

    <!-- Weather cards -->
    <div class="grid grid-cols-1 xl:grid-cols-2 gap-6">
      <div v-for="(place, idx) in places" :key="idx">
        <WeatherCard
          :place="place"
          :is-saved="isPlaceSaved(place)"
          @delete-place="emit('delete-place', $event)"
          @save-place="emit('save-place', $event)"
        />
      </div>
    </div>
  </main>
</template>
