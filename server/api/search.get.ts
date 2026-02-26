import { defineEventHandler, getQuery } from 'h3';

export default defineEventHandler(async (event) => {
    const query = getQuery(event);
    const q = query.q as string;
    const config = useRuntimeConfig();
    const apiKey = config.weatherApiKey;

    if (!q || q.length < 2) return [];

    try {
        const url = `http://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(q)}&limit=5&appid=${apiKey}`;
        const results = await $fetch(url);
        return results;
    } catch (error) {
        return [];
    }
});
