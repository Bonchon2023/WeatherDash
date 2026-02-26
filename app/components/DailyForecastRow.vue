<template>
  <div class="flex items-center justify-between py-3 border-b border-slate-100 dark:border-slate-700/50 last:border-0 group cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg px-2 -mx-2 transition-colors">
    <p class="w-16 text-slate-500 dark:text-slate-400 font-medium text-sm">{{ dayName }}</p>
    
    <div class="flex items-center gap-3 flex-1 justify-center">
      <span :class="['material-symbols-outlined text-xl', iconColor]">{{ materialIcon }}</span>
      <span v-if="pop > 0" class="text-xs font-bold text-blue-500 bg-blue-100 dark:bg-blue-900/30 px-2 py-0.5 rounded-full">{{ Math.round(pop * 100) }}%</span>
    </div>
    
    <div class="flex gap-3 text-sm font-medium w-20 justify-end">
      <span class="text-slate-900 dark:text-white">{{ displayMax }}°</span>
      <span class="text-slate-400 dark:text-slate-600">{{ displayMin }}°</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  data: any;
  isCelsius: boolean;
}>();

const getTemp = (temp: number) => {
  return props.isCelsius ? Math.round(temp) : Math.round((temp * 9/5) + 32);
};

const displayMax = computed(() => getTemp(props.data.main.temp_max || props.data.main.temp));
const displayMin = computed(() => getTemp(props.data.main.temp_min || props.data.main.temp));
const pop = computed(() => props.data.pop || 0);

const dayName = computed(() => {
  const date = new Date(props.data.dt * 1000);
  const today = new Date();
  if (date.getDate() === today.getDate() && date.getMonth() === today.getMonth()) return 'Today';
  return date.toLocaleDateString('en-US', { weekday: 'short' });
});

const weatherMain = computed(() => props.data.weather[0].main.toLowerCase());

const materialIcon = computed(() => {
  if (weatherMain.value.includes('rain') || weatherMain.value.includes('drizzle')) return 'rainy';
  if (weatherMain.value.includes('clear')) return 'sunny';
  if (weatherMain.value.includes('cloud')) return 'cloud';
  if (weatherMain.value.includes('snow')) return 'cloudy_snowing';
  if (weatherMain.value.includes('thunderstorm')) return 'thunderstorm';
  return 'partly_cloudy_day';
});

const iconColor = computed(() => {
  if (weatherMain.value.includes('rain') || weatherMain.value.includes('drizzle')) return 'text-blue-500';
  if (weatherMain.value.includes('clear')) return 'text-yellow-500';
  if (weatherMain.value.includes('cloud')) return 'text-slate-400 dark:text-slate-500';
  if (weatherMain.value.includes('snow')) return 'text-blue-200';
  if (weatherMain.value.includes('thunderstorm')) return 'text-purple-500';
  return 'text-yellow-500';
});
</script>
