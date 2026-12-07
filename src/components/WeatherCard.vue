<script setup>
import { getWeatherBackground } from '../utils/weatherBackground.js'
import { ref } from 'vue'
import BorderLine from './BorderLine.vue'
import WeatherForecastDay from './WeatherForecastDay.vue'
import WeatherInfo from './WeatherInfo.vue'

const props = defineProps({
  place: Object,
  isSaved: Boolean,
})

const emit = defineEmits(['delete-place', 'save-place'])

const showWeatherInfo = ref(false)

const removePlace = (placeName) => {
  emit('delete-place', placeName)
  showWeatherInfo.value = false
}

// Function to determine the background class based on weather conditions and time of day builded with chatgpt & copilot
</script>

<template>
  <div
    :class="getWeatherBackground(place)"
    class="w-full aspect-video p-10 rounded-lg shadow-lg gap-6 mb-6 relative overflow-hidden bg-blue-400 aspect-video bg-cover bg-center bg-no-repeat"
  >
    <div class="w-1/2 ml-auto bg-white/30 backdrop-blur-[1px] rounded-2xl p-6 text-blue-900">
      <!-- Location & time -->
      <div class="mb-2 flex justify-between items-center">
        <div class="flex items-center justify-center gap-2">
          <i class="fa-solid fa-location-dot"></i>
          <h1 class="text-2xl">{{ place.location.name }}</h1>
        </div>
        <div class="flex items-center justify-center gap-2">
          <i class="fa-solid fa-clock"></i>
          <h1 class="text-2xl">
            {{ new Date(place.location.localtime).getHours() }}:{{
              new Date(place.location.localtime).getMinutes()
            }}
          </h1>
        </div>
      </div>

      <!-- current weather -->
      <div class="text-center flex-1">
        <h1 class="text-8xl mb-2 -mr-4">{{ Math.round(place.current.temp_c) }}&deg;</h1>
        <p class="text-2xl">{{ place.current.condition.text }}</p>
      </div>

      <BorderLine />

      <!-- forecast -->
      <div v-for="(day, idx) in place.forecast.forecastday" :key="idx">
        <WeatherForecastDay :day="day" />
      </div>

      <!-- forecast btn & card actions -->
      <div class="flex justify-between items-center gap-2 mt-4">
        <button
          @click="emit('save-place', place)"
          :disabled="isSaved"
          class="flex items-center gap-2"
          :class="{ 'opacity-70 cursor-default': isSaved }"
        >
          <i :class="isSaved ? 'fa-solid fa-bookmark' : 'fa-regular fa-bookmark'"></i>

          {{ isSaved ? 'Saved' : 'Save' }}
        </button>

        <button @click="showWeatherInfo = true">
          More <i class="fa-solid fa-arrow-right text-sm -mb-px"></i>
        </button>
      </div>
    </div>

    <!-- info -->
    <transition name="fade">
      <div v-show="showWeatherInfo">
        <WeatherInfo
          :place="place"
          @close-info="showWeatherInfo = false"
          @remove-place="removePlace(place.location.name)"
        />
      </div>
    </transition>
  </div>
</template>

<style scoped>
.bg-day {
  background: linear-gradient(to bottom, #077ce9, #91d9f1); /* Light blue gradient for day */
}
.bg-night {
  background: linear-gradient(to bottom, #060011, #170a4f); /* Dark blue for night */
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
