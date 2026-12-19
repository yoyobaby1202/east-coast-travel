import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import {VitePWA} from 'vite-plugin-pwa';
const base=process.env.VITE_BASE_PATH||'/';
export default defineConfig({base,plugins:[react(),tailwindcss(),VitePWA({registerType:'prompt',includeAssets:['fonts/*.woff2','icons/*.svg'],manifest:{name:'和你一起，沿著海岸跨年',short_name:'東海岸手帳',lang:'zh-TW',start_url:base,scope:base,display:'standalone',background_color:'#fffcf6',theme_color:'#fffcf6',icons:[{src:'icons/coast.svg',sizes:'any',type:'image/svg+xml',purpose:'any'}]},workbox:{globPatterns:['**/*.{js,css,html,svg,woff2}'],navigateFallback:base+'index.html',cleanupOutdatedCaches:true}})]});
