<script setup>
import { reactive } from 'vue'

const emit = defineEmits(['place-data'])

const searchTerm = reactive({
  query: '',
  timeout: null,
  results: null,
})

const handleSearch = () => {
  clearTimeout(searchTerm.timeout)
  searchTerm.timeout = setTimeout(async () => {
    if (searchTerm.query !== '') {
      const res = await fetch(
        `https://api.weatherapi.com/v1/search.json?key=e88e61980e6d464f95d231601262411&q=${searchTerm.query}`,
      )

      const data = await res.json()
      searchTerm.results = data
    } else {
      searchTerm.results = null
    }
  }, 500)
}

const getWeather = async (id) => {
  const res = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=e88e61980e6d464f95d231601262411&q=id:${id}&days=3&aqi=no&alerts=no`,
  )

  const data = await res.json()

  emit('place-data', data)

  searchTerm.query = ''
  searchTerm.results = null
}
</script>

<template>
  <div>
    <!-- search field -->
    <form>
      <div
        class="flex items-center gap-3 px-4 py-3 bg-[#FFF4CC] border border-[#F4D77A] rounded-xl shadow-sm focus-within:border-[#92701E] transition-colors"
      >
        <i class="fa-solid fa-magnifying-glass text-[#92701E]"></i>

        <input
          type="text"
          placeholder="Search for a place"
          class="w-full bg-transparent border-0 outline-none text-[#59420C] placeholder:text-[#92701E]"
          v-model="searchTerm.query"
          @input="handleSearch"
        />
      </div>
    </form>

    <!-- Search suggestions -->
    <div
      v-if="searchTerm.results !== null && searchTerm.results.length > 0"
      class="bg-[#FFF4CC] border border-[#F4D77A] my-2 rounded-xl shadow-md overflow-hidden"
    >
      <div
        v-for="place in searchTerm.results"
        :key="place.id"
        class="border-b border-[#F4D77A] last:border-b-0"
      >
        <button
          @click="getWeather(place.id)"
          class="w-full text-left px-4 py-3 text-sm text-[#59420C] hover:bg-[#FFE8A3] transition-colors"
        >
          {{ place.name }}, {{ place.region }}, {{ place.country }}
        </button>
      </div>
    </div>
  </div>
</template>
