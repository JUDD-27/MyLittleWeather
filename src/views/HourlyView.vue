<script setup>
import BarChart from '../components/BarChart.vue'
import { computed } from 'vue'
import { getWeatherBackground } from '../utils/weatherBackground.js'

// Props for the HourlyView component
const props = defineProps({
  places: Array,
  selectedPlace: Object,
})

//Temperature Data for Bar Chart Component
const temperatureData = computed(() => {
  const hours = props.selectedPlace?.forecast.forecastday[0].hour || []

  return {
    labels: hours.map((hour) => hour.time.split(' ')[1]),
    datasets: [
      {
        label: 'Temperature (°C)',
        backgroundColor: '#F2C078',
        borderRadius: 8,
        borderSkipped: false,
        barPercentage: 0.7,
        data: hours.map((hour) => hour.temp_c),
      },
    ],
  }
})

//Rainfall Data for Bar Chart Component
const rainfallData = computed(() => {
  const hours = props.selectedPlace?.forecast.forecastday[0].hour || []

  return {
    labels: hours.map((hour) => hour.time.split(' ')[1]),
    datasets: [
      {
        label: 'Rainfall (mm)',
        backgroundColor: '#4169B5',
        borderRadius: 8,
        borderSkipped: false,
        barPercentage: 0.7,
        data: hours.map((hour) => hour.precip_mm),
      },
    ],
  }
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

    <div v-if="selectedPlace">
      <div class="w-1/2 mt-20 ml-auto flex flex-col gap-20">
        <BarChart :chartData="temperatureData" />
        <BarChart :chartData="rainfallData" />
      </div>
    </div>

    <p v-else>Please select a location first.</p>
  </main>
</template>
