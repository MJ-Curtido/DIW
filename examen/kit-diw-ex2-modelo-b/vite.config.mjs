// Vite del examen (NO LO TOQUES). Vite, Sass y Tailwind ya vienen instalados en la imagen de Docker.
import tailwindcss from "@tailwindcss/vite";

export default {
  appType: "mpa",
  cacheDir: "/tmp/vite", // nada de node_modules en la carpeta del examen
  plugins: [tailwindcss()],
  css: { devSourcemap: true }, // F12 enseña el .scss y la línea de cada regla
  server: { watch: { ignored: ["**/.registro/**", "**/imagen/**"] } },
};
