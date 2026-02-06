import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [react()],
    server: {
      host: "0.0.0.0",
      port: parseInt(env.VITE_SERVER_PORT) || 5173,
      strictPort: true,
      watch: {
        usePolling: true,
      },
      hmr: {
        clientPort: parseInt(env.VITE_HMR_CLIENT_PORT) || 80,
        protocol: env.VITE_HMR_PROTOCOL || "wss",
        host: env.VITE_HOST_NAME || "localhost",
      },
      cors: true,
      // Allow access from these hosts
      allowedHosts: [
        "localhost",
        env.VITE_HOST_NAME || "localhost",
        `.${env.VITE_HOST_NAME || "localhost"}`,
      ],
    },
  };
});
