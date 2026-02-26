import { defineEventHandler, getRouterParam, proxyRequest } from 'h3';

export default defineEventHandler(async (event) => {
    const layer = getRouterParam(event, 'layer');
    const z = getRouterParam(event, 'z');
    const x = getRouterParam(event, 'x');
    const y = getRouterParam(event, 'y');
    const config = useRuntimeConfig();

    const url = `https://tile.openweathermap.org/map/${layer}/${z}/${x}/${y}.png?appid=${config.weatherApiKey}`;

    // Use H3 proxy request to stream the image binary back to the client directly
    return proxyRequest(event, url);
});
