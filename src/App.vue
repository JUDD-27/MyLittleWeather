<script setup>
import { RouterLink, RouterView } from 'vue-router'
import { ref, watch, onMounted } from 'vue'

const places = ref([])
const selectedPlace = ref(null)
const savedPlaces = ref([])

const addPlace = (data) => {
  places.value.push(data)
  selectedPlace.value = data
}

const deletePlace = (name) => {
  places.value = places.value.filter((p) => p.location.name !== name)

  if (selectedPlace.value?.location.name === name) {
    selectedPlace.value = places.value[0] || null
  }
}

const selectPlace = (place) => {
  selectedPlace.value = place
}

// Save a place to the savedPlaces list if it's not already saved
// This section was builded following youtobe tutorial on saving locations in local storage and chatgpt guidance
const savePlace = (place) => {
  const alreadySaved = savedPlaces.value.some(
    (p) => p.location.lat === place.location.lat && p.location.lon === place.location.lon,
  )

  if (!alreadySaved) {
    savedPlaces.value.push(place)
  }
}

const removeSavedPlace = (place) => {
  savedPlaces.value = savedPlaces.value.filter(
    (p) => p.location.lat !== place.location.lat || p.location.lon !== place.location.lon,
  )
}

watch(
  savedPlaces,
  (newPlaces) => {
    const savedLocations = newPlaces.map((place) => ({
      name: place.location.name,
      lat: place.location.lat,
      lon: place.location.lon,
    }))

    localStorage.setItem('savedLocations', JSON.stringify(savedLocations))
  },
  { deep: true },
)

const getSavedWeather = async (lat, lon) => {
  const res = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=e88e61980e6d464f95d231601262411&q=${lat},${lon}&days=3&aqi=no&alerts=no`,
  )

  if (!res.ok) {
    throw new Error('Failed to retrieve saved location weather')
  }

  return await res.json()
}

onMounted(async () => {
  const savedLocations = JSON.parse(localStorage.getItem('savedLocations') || '[]')

  try {
    const restoredPlaces = await Promise.all(
      savedLocations.map((loc) => getSavedWeather(loc.lat, loc.lon)),
    )

    savedPlaces.value = restoredPlaces
    places.value = [...restoredPlaces]

    if (restoredPlaces.length > 0) {
      selectedPlace.value = restoredPlaces[0]
    }
  } catch (error) {
    console.error('Failed to restore saved locations:', error)
  }
})
</script>

<template>
  <div class="flex flex-row min-h-screen bg-[#FFFCF0]">
    <nav class="flex flex-col gap-6 p-6 w-64 shrink-0 min-h-screen bg-[#FFF4CC] text-[#59420C]">
      <!-- Logo and App Name -->
      <div class="flex items-center gap-2 mb-8">
        <i class="fa-solid fa-cloud-sun text-2xl"></i>
        <h1 class="text-xl font-bold">MyLittleWeather</h1>
      </div>

      <!-- Navigation Links -->
      <div class="flex flex-col gap-2">
        <RouterLink
          to="/"
          class="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-[#FFE8A3] transition-colors"
          exact-active-class="bg-[#F4D77A] font-bold"
        >
          <i class="fa-solid fa-house w-5"></i>
          Home
        </RouterLink>

        <RouterLink
          to="/hourly"
          class="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-[#FFE8A3] transition-colors"
          exact-active-class="bg-[#F4D77A] font-bold"
        >
          <i class="fa-solid fa-clock w-5"></i>
          Hourly
        </RouterLink>

        <RouterLink
          to="/forecast"
          class="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-[#FFE8A3] transition-colors"
          exact-active-class="bg-[#F4D77A] font-bold"
        >
          <i class="fa-solid fa-calendar-days w-5"></i>
          3 Day Forecast
        </RouterLink>
      </div>

      <!-- Saved Locations -->
      <div class="flex flex-col gap-3 mt-auto border-t border-[#F4D77A] pt-6">
        <h2 class="text-xs font-semibold uppercase tracking-wider text-[#92701E]">
          Saved Locations
        </h2>

        <div
          v-for="(place, idx) in savedPlaces"
          :key="idx"
          class="flex items-center justify-between gap-3 px-3 py-2 rounded-lg hover:bg-[#FFE8A3] transition-colors"
        >
          <button @click="selectPlace(place)" class="flex items-center gap-3 text-left text-sm">
            <i class="fa-solid fa-bookmark text-[#92701E]"></i>
            {{ place.location.name }}
          </button>

          <button
            @click="removeSavedPlace(place)"
            class="text-[#92701E] hover:text-red-500 transition-colors"
            :aria-label="'Remove ' + place.location.name"
          >
            <i class="fa-solid fa-trash text-xs"></i>
          </button>
        </div>
      </div>
    </nav>

    <div class="flex-1 min-w-0">
      <RouterView
        :places="places"
        :selectedPlace="selectedPlace"
        :savedPlaces="savedPlaces"
        @place-data="addPlace"
        @delete-place="deletePlace"
        @select-place="selectPlace"
        @save-place="savePlace"
      />
    </div>
  </div>
</template>
