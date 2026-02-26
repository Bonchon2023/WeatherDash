<template>
  <div class="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display antialiased min-h-screen flex flex-col">
    <div class="relative flex flex-1 w-full flex-col overflow-x-hidden">
      
      <!-- Navbar (emit go-home to reset to default city) -->
      <Navbar @get-location="getLocation" @go-home="handleSearch(savedCities[0] || 'Bangkok')" />

      <main class="flex-1 flex flex-col items-center py-8 px-4 lg:px-10">
        <div class="w-full max-w-6xl flex flex-col gap-8">
          
          <!-- Search Bar from prototype -->
          <div class="w-full max-w-2xl mx-auto relative z-50">
            <form @submit.prevent="handleSearch(localSearchQuery)" class="relative flex w-full items-center group">
              <div class="absolute left-4 text-slate-400 dark:text-slate-500 flex items-center justify-center transition-colors group-focus-within:text-primary">
                <span class="material-symbols-outlined">search</span>
              </div>
              <input 
                v-model="localSearchQuery"
                @input="onSearchInput"
                aria-label="Search location" 
                class="w-full h-12 lg:h-14 pl-12 pr-4 rounded-xl bg-white dark:bg-card-dark border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all shadow-sm" 
                placeholder="Search city or zip code..." 
                type="text"
              />
              <div v-if="isSearching" class="absolute right-4">
                <div class="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-primary"></div>
              </div>
            </form>
            
            <!-- Autocomplete Dropdown -->
            <div v-if="searchResults.length > 0" class="absolute top-full mt-2 w-full bg-white dark:bg-card-dark border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg overflow-hidden flex flex-col z-50">
              <button 
                v-for="(res, index) in searchResults" 
                :key="index"
                @click="selectSearchResult(res)"
                class="w-full text-left px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800 border-b border-slate-100 dark:border-slate-800 last:border-0 transition-colors flex items-center justify-between"
              >
                <div>
                  <span class="font-medium text-slate-900 dark:text-white">{{ res.name }}</span>
                  <span v-if="res.state" class="text-slate-500 dark:text-slate-400 text-sm ml-1">, {{ res.state }}</span>
                </div>
                <span class="text-xs bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded text-slate-500 dark:text-slate-400">{{ res.country }}</span>
              </button>
            </div>
          </div>

          <!-- Loading State -->
          <div v-if="isLoading && !weatherData" class="flex justify-center py-20 w-full relative z-10">
            <div class="animate-spin rounded-full h-14 w-14 border-t-2 border-b-2 border-primary"></div>
          </div>
          
          <!-- Error State -->
          <div v-else-if="errorMessage" class="bg-red-500/10 border border-red-500/50 text-red-500 p-5 rounded-2xl text-center w-full max-w-2xl mx-auto relative z-10">
            <p class="text-lg flex items-center justify-center gap-2"><span class="material-symbols-outlined">error</span> {{ errorMessage }}</p>
          </div>

          <!-- Weather Dashboard Grid -->
          <div v-else-if="weatherData" class="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full relative z-10">
            
            <!-- Left Column: Current Weather (Hero) & Stats -->
            <div class="lg:col-span-8 flex flex-col gap-6">
              <CurrentWeather 
                :weather="weatherData.current"
                :isCelsius="isCelsius"
                :forecast="weatherData.forecast"
                :aqi="weatherData.aqi"
                :uvi="weatherData.uvi"
                @save-city="saveCity"
                @toggle-temp="isCelsius = !isCelsius"
              />
            </div>

            <!-- Right Column: 7-Day Forecast -->
            <div class="lg:col-span-4 flex flex-col h-full">
              <div class="bg-white dark:bg-card-dark rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm flex-1">
                <div class="flex items-center justify-between mb-6">
                  <h3 class="text-lg font-bold text-slate-900 dark:text-white">5-Day Forecast</h3>
                  <button class="text-primary text-sm font-medium hover:underline">View All</button>
                </div>
                <div class="flex flex-col gap-1">
                  <DailyForecastRow 
                    v-for="item in filteredForecast" 
                    :key="item.dt" 
                    :data="item"
                    :isCelsius="isCelsius"
                  />
                </div>
              </div>
            </div>

          </div>

          <!-- Hourly Forecast Row (Horizontal Scroll) -->
          <div v-if="weatherData" class="mt-4 relative z-10">
            <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-4 px-1">Hourly Forecast</h2>
            <div class="flex overflow-x-auto gap-4 pb-4 no-scrollbar">
              <HourlyForecastCard 
                v-for="(item, index) in next24Hours" 
                :key="item.dt" 
                :data="item"
                :isCelsius="isCelsius"
                :isNow="index === 0"
              />
            </div>
          </div>
          
          <!-- Interactive Weather Map -->
          <div v-if="weatherData" class="mt-4 relative z-10">
             <ClientOnly>
               <WeatherMap 
                 :lat="weatherData.current.coord.lat" 
                 :lon="weatherData.current.coord.lon" 
                 @get-location="getLocation"
               />
             </ClientOnly>
          </div>

          <!-- Saved Cities (Optional, from original logic) -->
          <div v-if="savedCities.length > 0 && !weatherData && !isLoading" class="mt-8 text-center text-slate-600 dark:text-slate-400">
            <h2 class="text-lg font-medium mb-4 opacity-80">Or choose a saved city</h2>
            <div class="flex flex-wrap justify-center gap-3">
              <button 
                v-for="city in savedCities" :key="city" 
                @click="handleSearch(city)" 
                class="px-5 py-2 bg-white dark:bg-card-dark hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full text-sm font-medium transition border border-slate-200 dark:border-slate-700 shadow-sm"
              >
                {{ city }}
              </button>
            </div>
          </div>

        </div>
      </main>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';

const { weatherData, isLoading, errorMessage, fetchWeather, savedCities, loadSavedCities, saveCity } = useWeather();
const isCelsius = ref(true);
const localSearchQuery = ref('');

// Autocomplete State
const searchResults = ref<any[]>([]);
const isSearching = ref(false);
let searchTimeout: any = null;

onMounted(() => {
  loadSavedCities();
  // Request user location on initial load
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        fetchWeather({ lat: position.coords.latitude, lon: position.coords.longitude });
      },
      () => {
        // Fallback if denied
        fallbackToSavedOrBangkok();
      }
    );
  } else {
    fallbackToSavedOrBangkok();
  }
});

const fallbackToSavedOrBangkok = () => {
  if (savedCities.value.length > 0) {
    fetchWeather({ city: savedCities.value[0] });
  } else {
    fetchWeather({ city: 'Bangkok' });
  }
};

const onSearchInput = () => {
  if (searchTimeout) clearTimeout(searchTimeout);
  if (!localSearchQuery.value || localSearchQuery.value.trim().length < 2) {
    searchResults.value = [];
    isSearching.value = false;
    return;
  }
  
  isSearching.value = true;
  searchTimeout = setTimeout(async () => {
    try {
      const res = await $fetch('/api/search', { params: { q: localSearchQuery.value } });
      searchResults.value = (res as any[]) || [];
    } catch (e) {
      searchResults.value = [];
    } finally {
      isSearching.value = false;
    }
  }, 300); // 300ms debounce
};

const selectSearchResult = (result: any) => {
  localSearchQuery.value = '';
  searchResults.value = [];
  fetchWeather({ lat: result.lat, lon: result.lon });
};

const handleSearch = (city: string) => {
  if (city.trim()) {
    fetchWeather({ city });
    localSearchQuery.value = '';
    searchResults.value = [];
  }
};

const getLocation = () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        errorMessage.value = '';
        fetchWeather({ lat: position.coords.latitude, lon: position.coords.longitude });
      },
      (error) => { 
        errorMessage.value = "Unable to access your location. Please check browser permissions."; 
      }
    );
  } else {
    errorMessage.value = "Geolocation is not supported by your browser.";
  }
};

// Filter forecast to get ~5 days (every 8th item since data is every 3 hours)
const filteredForecast = computed(() => {
  if (!weatherData.value?.forecast?.list) return [];
  return weatherData.value.forecast.list.filter((_: any, index: number) => index % 8 === 0).slice(0, 5);
});

// Get next 8 items for "Hourly" (next 24 hours roughly)
const next24Hours = computed(() => {
  if (!weatherData.value?.forecast?.list) return [];
  return weatherData.value.forecast.list.slice(0, 8);
});
</script>