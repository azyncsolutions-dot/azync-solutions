import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import Sitemap from 'vite-plugin-sitemap'
import { HIDDEN_PAGES } from './src/data/site.js'

const dynamicRoutes = [
  '/',
  '/riley',
  '/sofia',
  '/about',
  '/services',
  '/portfolio',
  '/reviews',
  '/blog',
  '/contact',
  '/hire-us',
  '/privacy',
  '/terms'
].filter((route) => !HIDDEN_PAGES.includes(route));

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    Sitemap({
      hostname: 'https://www.azyncsolutions.com',
      dynamicRoutes,
    }),
  ],
})
