// Run from frontend. This entry checks the module separately from the team router.
import react from '@vitejs/plugin-react';
export default {
  plugins: [react()],
  server: { open: '/template-demo.html' },
  build: {
    write: false,
    rollupOptions: { input: ['template-demo.html', 'src/template-engine/index.jsx'] }
  }
};
