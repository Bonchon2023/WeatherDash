<template>
  <div :class="[
    'flex-none w-32 rounded-xl p-4 flex flex-col items-center gap-3 transition-all',
    isNow 
      ? 'bg-primary text-white shadow-lg shadow-primary/20 ring-2 ring-primary' 
      : 'bg-white dark:bg-card-dark border border-slate-200 dark:border-slate-700 shadow-sm'
  ]">
    <p :class="['text-sm font-medium', isNow ? 'opacity-90' : 'text-slate-500 dark:text-slate-400']">{{ timeLabel }}</p>
    
    <span :class="['material-symbols-outlined text-3xl', isNow ? 'text-white' : iconColor]">{{ materialIcon }}</span>
    
    <p :class="['text-xl font-bold', !isNow && 'text-slate-900 dark:text-white']">{{ displayTemp }}°</p>
    
    <div v-if="pop > 0 || isNow" :class="[
      'text-xs px-2 py-0.5 rounded-full font-bold',
      isNow ? 'bg-white/20' : 'text-blue-500 bg-blue-100 dark:bg-blue-900/30'
    ]">
      {{ Math.round(pop * 100) }}%
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  data: any;
  isCelsius: boolean;
  isNow?: boolean;
}>();

const getTemp = (temp: number) => {
  return props.isCelsius ? Math.round(temp) : Math.round((temp * 9/5) + 32);
};

const displayTemp = computed(() => getTemp(props.data.main.temp));
const pop = computed(() => props.data.pop || 0);

const timeLabel = computed(() => {
  if (props.isNow) return 'Now';
  const date = new Date(props.data.dt * 1000);
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
});

const weatherMain = computed(() => props.data.weather[0].main.toLowerCase());
const isNight = computed(() => props.data.sys?.pod === 'n' || props.data.weather[0].icon.includes('n'));

const materialIcon = computed(() => {
  if (weatherMain.value.includes('rain')) return 'rainy';
  if (weatherMain.value.includes('clear')) return isNight.value ? 'clear_night' : 'sunny';
  if (weatherMain.value.includes('cloud')) return isNight.value ? 'partly_cloudy_night' : 'cloud';
  return 'partly_cloudy_day';
});

const iconColor = computed(() => {
  if (weatherMain.value.includes('rain')) return 'text-blue-400';
  if (weatherMain.value.includes('clear')) return isNight.value ? 'text-indigo-400' : 'text-yellow-500';
  if (weatherMain.value.includes('cloud')) return 'text-slate-400 dark:text-slate-500';
  return 'text-indigo-400';
});
</script>
