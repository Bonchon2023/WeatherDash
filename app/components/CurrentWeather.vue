<template>
  <div class="flex flex-col gap-6">
    <!-- Hero Card -->
    <div :class="['relative overflow-hidden rounded-2xl p-8 lg:p-10 shadow-lg border border-white/10', heroBackground]">
      <div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80')] bg-cover bg-center opacity-30 mix-blend-overlay" data-alt="Weather background texture"></div>
      <div class="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
      
      <div class="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div class="flex flex-col">
          <div class="flex items-center gap-2 mb-1">
            <span class="material-symbols-outlined text-primary text-xl">location_on</span>
            <h1 class="text-white text-3xl md:text-5xl font-bold tracking-tight">
              {{ weather.name }}, {{ weather.sys.country }}
              <button @click="$emit('save-city', weather.name)" class="text-sm align-middle opacity-60 hover:opacity-100 transition ml-2 bg-black/20 px-2 py-1 rounded-full" title="Save City">⭐ Save</button>
            </h1>
          </div>
          <p class="text-blue-200 text-lg font-medium flex items-center gap-2">
             {{ currentDateFormatted }}
          </p>
        </div>
        <div class="flex flex-col items-end">
          <img :src="`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`" class="w-24 h-24 md:w-32 md:h-32 object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.3)] filter contrast-125" alt="Weather Icon">
        </div>
      </div>

      <div class="relative z-10 mt-12 flex flex-col md:flex-row items-end justify-between gap-6">
        <div>
          <div class="flex items-start">
            <p class="text-white text-6xl md:text-8xl font-bold tracking-tighter">{{ displayTemp }}</p>
            <button @click="$emit('toggle-temp')" class="text-white text-3xl md:text-4xl mt-2 ml-2 hover:text-blue-300 font-bold transition">
              °{{ isCelsius ? 'C' : 'F' }}
            </button>
          </div>
          <p class="text-blue-200 text-xl mt-2 font-medium capitalize">{{ weather.weather[0].description }}</p>
        </div>
        <div class="flex gap-4">
          <div class="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center min-w-[80px]">
            <p class="text-blue-200 text-xs uppercase font-bold tracking-wider mb-1">Low</p>
            <p class="text-white font-bold">{{ displayMinTemp }}°</p>
          </div>
          <div class="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center min-w-[80px]">
            <p class="text-blue-200 text-xs uppercase font-bold tracking-wider mb-1">High</p>
            <p class="text-white font-bold">{{ displayMaxTemp }}°</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Stats Cards Grid -->
    <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
      
      <!-- Card 1: Feels Like -->
      <div class="bg-white dark:bg-card-dark rounded-xl p-4 lg:p-5 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between h-32">
        <div class="flex items-center gap-2 text-slate-500 dark:text-slate-400">
          <span class="material-symbols-outlined text-lg">device_thermostat</span>
          <span class="text-xs lg:text-sm font-medium uppercase tracking-wide">Feels Like</span>
        </div>
        <div>
          <div class="text-2xl font-bold text-slate-900 dark:text-white">{{ displayFeelsLike }}°{{ isCelsius ? 'C' : 'F' }}</div>
          <div class="text-xs font-medium text-slate-500 mt-1">Actual {{ displayTemp }}°</div>
        </div>
      </div>
      
      <!-- Card 2: Wind -->
      <div class="bg-white dark:bg-card-dark rounded-xl p-4 lg:p-5 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between h-32">
        <div class="flex items-center gap-2 text-slate-500 dark:text-slate-400">
          <span class="material-symbols-outlined text-lg">air</span>
          <span class="text-xs lg:text-sm font-medium uppercase tracking-wide">Wind</span>
        </div>
        <div>
          <div class="text-2xl font-bold text-slate-900 dark:text-white">{{ weather.wind.speed }} m/s</div>
          <div class="text-xs font-medium text-blue-500 flex items-center gap-1 mt-1">
            <span class="material-symbols-outlined text-xs">compare_arrows</span> Dir {{ weather.wind.deg || 0 }}°
          </div>
        </div>
      </div>
      
      <!-- Card 3: Humidity -->
      <div class="bg-white dark:bg-card-dark rounded-xl p-4 lg:p-5 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between h-32">
        <div class="flex items-center gap-2 text-slate-500 dark:text-slate-400">
          <span class="material-symbols-outlined text-lg">water_drop</span>
          <span class="text-xs lg:text-sm font-medium uppercase tracking-wide">Humidity</span>
        </div>
        <div>
          <div class="text-2xl font-bold text-slate-900 dark:text-white">{{ weather.main.humidity }}%</div>
          <div class="text-xs font-medium text-slate-500 mt-1">Dew Point likely {{ displayTemp - 2 }}°</div>
        </div>
      </div>

      <!-- Card 4: Pressure -->
      <div class="bg-white dark:bg-card-dark rounded-xl p-4 lg:p-5 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between h-32">
        <div class="flex items-center gap-2 text-slate-500 dark:text-slate-400">
          <span class="material-symbols-outlined text-lg">compress</span>
          <span class="text-xs lg:text-sm font-medium uppercase tracking-wide">Pressure</span>
        </div>
        <div>
          <div class="text-2xl font-bold text-slate-900 dark:text-white">{{ weather.main.pressure }} hPa</div>
          <div class="text-xs font-medium text-slate-500 mt-1">Atmospheric</div>
        </div>
      </div>
      
      <!-- Card 5: UV Index -->
      <div class="bg-white dark:bg-card-dark rounded-xl p-4 lg:p-5 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between h-32">
        <div class="flex items-center gap-2 text-slate-500 dark:text-slate-400">
          <span class="material-symbols-outlined text-lg">light_mode</span>
          <span class="text-xs lg:text-sm font-medium uppercase tracking-wide">UV Index</span>
        </div>
        <div>
          <div class="text-2xl font-bold text-slate-900 dark:text-white">{{ uvi !== null && uvi !== undefined ? uvi.toFixed(1) : '--' }}</div>
          <div :class="['text-xs font-bold mt-1 uppercase', uviColor]">{{ uviLabel }}</div>
        </div>
      </div>

      <!-- Card 6: Air Quality -->
      <div class="bg-white dark:bg-card-dark rounded-xl p-4 lg:p-5 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between h-32">
        <div class="flex items-center gap-2 text-slate-500 dark:text-slate-400">
          <span class="material-symbols-outlined text-lg">air</span>
          <span class="text-xs lg:text-sm font-medium uppercase tracking-wide">Air Quality</span>
        </div>
        <div>
          <div class="text-2xl font-bold text-slate-900 dark:text-white">{{ aqi !== null && aqi !== undefined ? aqi : '--' }} <span v-if="aqi" class="text-sm font-normal text-slate-500">AQI</span></div>
          <div :class="['text-xs font-bold mt-1 uppercase', aqiColor]">{{ aqiLabel }}</div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { CurrentWeather, ForecastData } from '../../types/weather';

const props = defineProps<{
  weather: CurrentWeather;
  forecast: ForecastData;
  aqi?: number;
  uvi?: number;
  isCelsius: boolean;
}>();

defineEmits(['save-city', 'toggle-temp']);

const getTemp = (temp: number) => {
  return props.isCelsius ? Math.round(temp) : Math.round((temp * 9/5) + 32);
};

const displayTemp = computed(() => getTemp(props.weather.main.temp));
const displayFeelsLike = computed(() => getTemp(props.weather.main.feels_like || props.weather.main.temp));

const displayMinTemp = computed(() => {
  if (props.forecast && props.forecast.list && props.forecast.list.length > 0) {
    const todayTemps = props.forecast.list.slice(0, 8).map(i => i.main.temp_min || i.main.temp);
    return getTemp(Math.min(...todayTemps));
  }
  return getTemp(props.weather.main.temp_min || props.weather.main.temp);
});

const displayMaxTemp = computed(() => {
  if (props.forecast && props.forecast.list && props.forecast.list.length > 0) {
    const todayTemps = props.forecast.list.slice(0, 8).map(i => i.main.temp_max || i.main.temp);
    return getTemp(Math.max(...todayTemps));
  }
  return getTemp(props.weather.main.temp_max || props.weather.main.temp);
});

const currentDateFormatted = computed(() => {
  return new Date().toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'short' });
});

const heroBackground = computed(() => {
  const main = props.weather.weather[0].main.toLowerCase();
  if (main.includes('rain') || main.includes('drizzle')) return 'bg-gradient-to-br from-blue-900 to-slate-900';
  if (main.includes('clear')) return 'bg-gradient-to-br from-indigo-600 to-blue-500';
  if (main.includes('cloud')) return 'bg-gradient-to-br from-slate-600 to-slate-800';
  if (main.includes('snow')) return 'bg-gradient-to-br from-blue-200 to-slate-400';
  return 'bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950';
});

// UVI Logic
const uviLabel = computed(() => {
  if (props.uvi === undefined || props.uvi === null) return 'No Data';
  if (props.uvi <= 2) return 'Low';
  if (props.uvi <= 5) return 'Moderate';
  if (props.uvi <= 7) return 'High';
  if (props.uvi <= 10) return 'Very High';
  return 'Extreme';
});

const uviColor = computed(() => {
  if (props.uvi === undefined || props.uvi === null) return 'text-slate-500';
  if (props.uvi <= 2) return 'text-emerald-500';
  if (props.uvi <= 5) return 'text-yellow-500';
  if (props.uvi <= 7) return 'text-orange-500';
  if (props.uvi <= 10) return 'text-red-500';
  return 'text-purple-500';
});

// AQI Logic (OpenWeatherMap AQI is 1-5)
const aqiLabel = computed(() => {
  if (!props.aqi) return 'No Data';
  switch (props.aqi) {
    case 1: return 'Good';
    case 2: return 'Fair';
    case 3: return 'Moderate';
    case 4: return 'Poor';
    case 5: return 'Very Poor';
    default: return 'Unknown';
  }
});

const aqiColor = computed(() => {
  if (!props.aqi) return 'text-slate-500';
  switch (props.aqi) {
    case 1: return 'text-emerald-500';
    case 2: return 'text-emerald-400';
    case 3: return 'text-yellow-500';
    case 4: return 'text-orange-500';
    case 5: return 'text-red-500';
    default: return 'text-slate-500';
  }
});
</script>