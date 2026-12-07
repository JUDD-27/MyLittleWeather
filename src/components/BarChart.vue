<script setup>
import { Bar } from 'vue-chartjs'

import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
} from 'chart.js'

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)

defineProps({
  chartData: {
    type: Object,
    required: true,
  },
})

// Chart options for the Bar component compleated with Chatgpt
const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,

  plugins: {
    legend: {
      labels: {
        color: '#294A78',
        usePointStyle: true,
        pointStyle: 'circle',
        font: {
          size: 14,
          weight: 'bold',
        },
      },
    },
  },

  scales: {
    x: {
      grid: {
        display: false,
      },
      border: {
        display: false,
      },
      ticks: {
        color: '#294A78',
        maxRotation: 0,
        maxTicksLimit: 8,
      },
    },

    y: {
      grid: {
        color: 'rgba(41, 74, 120, 0.08)',
      },
      border: {
        display: false,
      },
      ticks: {
        color: '#294A78',
        maxTicksLimit: 5,
      },
    },
  },
}
</script>

<template>
  <div class="bg-[#FFFCF0]/40 backdrop-blur-[2px] rounded-2xl p-4">
    <div class="relative w-full h-[300px]">
      <Bar :data="chartData" :options="chartOptions" />
    </div>
  </div>
</template>
