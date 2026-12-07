<script setup>
import { getWeatherBackground } from '../utils/weatherBackground.js'

defineProps({
  places: Array,
  selectedPlace: Object,
})
</script>

<template>
  <main
    :class="getWeatherBackground(selectedPlace)"
    class="w-full min-h-screen bg-cover bg-left bg-no-repeat p-6 px-10"
  >
    <h1
      class="text-4xl font-bold"
      :class="selectedPlace?.current.is_day === 0 ? 'text-[#FFF4CC]' : 'text-[#59420C]'"
    >
      {{ selectedPlace?.location.name || 'Select a location' }}
    </h1>

    <div
      v-if="selectedPlace"
      class="w-1/2 mt-20 ml-auto bg-[#FFFCF0]/40 backdrop-blur-[1px] rounded-2xl p-6 text-slate-800"
    >
      <!-- Forecast Table -->
      <table class="w-full mt-6 text-center border-separate border-spacing-y-4">
        <thead :class="selectedPlace?.current.is_day === 0 ? 'text-[#FFF4CC]' : 'text-[#59420C]'">
          <tr>
            <th>Date</th>
            <th>Conditions</th>
            <th>High</th>
            <th>Low</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="(day, idx) in selectedPlace.forecast.forecastday"
            :key="idx"
            class="bg-[#FFF4CC]/60 text-[#59420C]"
          >
            <td class="p-4 rounded-l-xl">
              {{ day.date }}
            </td>

            <td class="p-4">
              {{ day.day.condition.text }}
            </td>

            <td class="p-4 font-bold text-[#C47B25]">{{ day.day.maxtemp_c }}°C</td>

            <td class="p-4 font-bold rounded-r-xl text-[#294A78]">{{ day.day.mintemp_c }}°C</td>
          </tr>
        </tbody>
      </table>
    </div>

    <p v-else>Please select a location first.</p>
  </main>
</template>
