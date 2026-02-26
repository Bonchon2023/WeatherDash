<template>
  <header class="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 px-6 py-4 lg:px-10 w-full bg-white/50 dark:bg-background-dark/50 backdrop-blur-md">
    <div class="flex items-center gap-3 text-slate-900 dark:text-white cursor-pointer" @click="$emit('go-home')">
      <div class="size-8 flex items-center justify-center text-primary">
        <span class="material-symbols-outlined text-3xl">water_drop</span>
      </div>
      <h2 class="text-xl font-bold leading-tight tracking-tight">WeatherDash</h2>
    </div>
    
    <!-- Desktop Navigation -->
    <div class="hidden md:flex flex-1 justify-end gap-6 items-center">
      <nav class="flex items-center gap-6">
        <a class="text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-white text-sm font-medium transition-colors cursor-pointer" @click="$emit('get-location')">
          <span class="flex items-center gap-1"><span class="material-symbols-outlined text-sm">my_location</span> Locate Me</span>
        </a>
        <a class="text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-white text-sm font-medium transition-colors" href="#">Dashboard</a>
        <a class="text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-white text-sm font-medium transition-colors" href="#">Maps</a>
      </nav>

      <!-- Theme Toggle -->
      <button @click="toggleTheme" class="flex items-center justify-center p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors" :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'">
        <span class="material-symbols-outlined">{{ isDark ? 'light_mode' : 'dark_mode' }}</span>
      </button>

      <div class="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-slate-200 dark:border-slate-700" data-alt="User profile avatar placeholder" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuDgCFxn4tlJ2vxMu93vi8ynbZDJksfQ23n6pWMEkyny-7EvMiR9qPgaqdxKovdiHVYmzmdTFrmKOwaJ53KtMfLfJ2xUxfStGs2Ca2kWgLlxtp9BtrBM5hTW8lwwvSXRrbZGsURUKjLjOjrio5nJnsABEvJe-REXF73PyPdkSAd9IBmIFJmLmFZntzWJprB4cqtR4H0l7TgtmHMP_BIzaCSq3-pmCcbV3-4DF53wCwn4gl-tDRVEfyE-Hp9TZln_N9Va7_uTY8hajaOC");'>
      </div>
    </div>
    
    <!-- Mobile Menu Icon -->
    <div class="md:hidden flex items-center gap-4 text-slate-500 dark:text-slate-400">
      <button @click="toggleTheme" class="hover:text-primary transition-colors">
        <span class="material-symbols-outlined">{{ isDark ? 'light_mode' : 'dark_mode' }}</span>
      </button>
      <button @click="$emit('get-location')" class="hover:text-primary transition-colors">
        <span class="material-symbols-outlined">my_location</span>
      </button>
      <button class="hover:text-primary transition-colors">
        <span class="material-symbols-outlined">menu</span>
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';

defineEmits(['get-location', 'go-home']);

const isDark = ref(true);

onMounted(() => {
  // Check local storage or system preference
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    isDark.value = true;
    document.documentElement.classList.add('dark');
  } else {
    isDark.value = false;
    document.documentElement.classList.remove('dark');
  }
});

const toggleTheme = () => {
  isDark.value = !isDark.value;
  if (isDark.value) {
    document.documentElement.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  } else {
    document.documentElement.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  }
};
</script>