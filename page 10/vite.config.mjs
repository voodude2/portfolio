import tailwind from '@tailwindcss/postcss';
import react from '@vitejs/plugin-react';
export default {
  base: './',
  plugins: [react()],
  css: {postcss: {plugins: [tailwind()]}},
  build: {outDir: 'assets', lib: {entry:'src/main.tsx', formats:['es'], fileName:()=> 'main.js', cssFileName:'style'}},
  define: {'process.env.NODE_ENV': '"production"'}
};
