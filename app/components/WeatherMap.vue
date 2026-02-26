<template>
  <div class="relative w-full h-[28rem] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm z-0">
    <div id="weather-map" class="w-full h-full z-0"></div>
    
    <div class="absolute bottom-4 left-4 right-4 flex justify-between items-end z-[400] pointer-events-none">
      
      <!-- Left side: My Location & Scale Bar -->
      <div class="flex flex-col gap-3 pointer-events-auto">
        <button @click="$emit('get-location')" class="bg-white/90 dark:bg-slate-800/90 backdrop-blur-md rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors flex items-center justify-center size-10" aria-label="My Location" title="My Location">
          <span class="material-symbols-outlined" style="font-size: 20px;">my_location</span>
        </button>

        <div class="bg-white/90 dark:bg-slate-800/90 backdrop-blur-md p-3 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 flex flex-col gap-2 w-48 sm:w-64">
           <div class="text-xs font-bold text-slate-900 dark:text-white">{{ currentLegend.title }}</div>
           <div class="h-2.5 w-full rounded-full" :style="{ background: currentLegend.gradient }"></div>
           <div class="flex justify-between text-[10px] text-slate-500 font-medium px-1">
             <span v-for="val in currentLegend.labels" :key="val">{{ val }}</span>
           </div>
        </div>
      </div>

      <!-- Right Side: Layer Selector -->
      <div class="pointer-events-auto bg-white/90 dark:bg-slate-800/90 backdrop-blur-md p-2.5 sm:p-3 rounded-xl shadow-lg flex flex-col gap-2 text-sm border border-slate-200 dark:border-slate-700">
        <div class="font-bold mb-1 text-slate-900 dark:text-white flex items-center gap-1"><span class="material-symbols-outlined text-sm text-primary">layers</span> Map Layer</div>
        <label class="flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300 hover:text-primary transition-colors">
          <input type="radio" value="temp_new" v-model="activeLayer" @change="updateLayer" class="text-primary focus:ring-primary h-4 w-4 accent-primary">
          <span>Temperature</span>
        </label>
        <label class="flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300 hover:text-primary transition-colors">
          <input type="radio" value="precipitation_new" v-model="activeLayer" @change="updateLayer" class="text-primary focus:ring-primary h-4 w-4 accent-primary">
          <span>Precipitation</span>
        </label>
        <label class="flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300 hover:text-primary transition-colors">
          <input type="radio" value="wind_new" v-model="activeLayer" @change="updateLayer" class="text-primary focus:ring-primary h-4 w-4 accent-primary">
          <span>Wind Speed</span>
        </label>
      </div>
      
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted, nextTick, computed } from 'vue';
import 'leaflet/dist/leaflet.css';

const props = defineProps<{
  lat: number;
  lon: number;
}>();

const emit = defineEmits(['error', 'get-location']);

const activeLayer = ref('temp_new');

// Legends definition for the scale bar
const legends = {
  temp_new: {
    title: 'Temperature (°C)',
    gradient: 'linear-gradient(to right, #821692, #0010d5, #00d463, #ffe600, #ff0000)',
    labels: ['-40', '-20', '0', '20', '40']
  },
  precipitation_new: {
    title: 'Precipitation (mm)',
    gradient: 'linear-gradient(to right, #e5e5e5, #88c5ef, #1862b5, #1623a1, #7815b8)',
    labels: ['0', '1', '10', '50', '100+']
  },
  wind_new: {
    title: 'Wind Speed (m/s)',
    gradient: 'linear-gradient(to right, #ffffff, #a8e7a8, #54ce54, #f1f143, #f35555)',
    labels: ['0', '10', '20', '50', '100+']
  }
};

const currentLegend = computed(() => legends[activeLayer.value as keyof typeof legends]);

let map: any = null;
let weatherLayer: any = null;
let L: any = null;

// The leaflet map needs access to window, so we must load it dynamically client-side
onMounted(async () => {
  if (typeof window !== 'undefined') {
    // Dynamic import to avoid SSR issues
    L = await import('leaflet');
    
    // Fix leaflet marker icon paths for Webpack/Vite
    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
      iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
    });

    await nextTick();
    
    // Create map
    map = L.map('weather-map').setView([props.lat, props.lon], 7);
    
    // Add base map (Voyager - Light/Clean map)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap contributors &copy; CARTO'
    }).addTo(map);

    // Call update API
    loadWeatherLayer();
  }
});

watch(() => [props.lat, props.lon], ([newLat, newLon]) => {
  if (map) {
    map.flyTo([newLat, newLon], 7, { animate: true, duration: 1.5 });
  }
});

const updateLayer = () => {
  if (L && map) {
    loadWeatherLayer();
  }
};

const loadWeatherLayer = () => {
  if (!map || !L) return;
  
  if (weatherLayer) {
    map.removeLayer(weatherLayer);
  }

  // Uses our Nuxt secure tile proxy route to fetch OpenWeatherMap tiles
  weatherLayer = L.tileLayer(`/api/tiles/${activeLayer.value}/{z}/{x}/{y}`, {
    maxZoom: 18,
    opacity: 0.8
  });
  weatherLayer.addTo(map);
};

onUnmounted(() => {
  if (map) {
    map.remove();
    map = null;
  }
});
</script>

<style scoped>
/* Ensure map controls stay underneath other fixed/absolute elements like dropdowns */
:deep(.leaflet-top), :deep(.leaflet-bottom) {
  z-index: 400 !important;
}
</style>
