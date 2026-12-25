// Run from frontend. This entry checks the module separately from the team router.
import react from '@vitejs/plugin-react';
export default {
  plugins: [react()],
  server: { open: '/member3.html' },
  build: {
    write: false,
    rollupOptions: { input: ['member3.html', 'src/member3/index.jsx'] }
  }
};
