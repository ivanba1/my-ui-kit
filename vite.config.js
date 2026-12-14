import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

import viteBasepath from 'vite-basepath';
export default defineConfig({ plugins: [viteBasepath(), react()] });