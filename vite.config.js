import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    root: './src/', // some people put the index.html in the root so wouldn't have to specify this option. 
                    // in retro I think I prefer that but too late...the whole course is based on this structure

});