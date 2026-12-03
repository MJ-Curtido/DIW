# DIW · Parcial 2 · Imagen del examen: Node 22 con Vite, Sass y Tailwind ya instalados (el día del examen no hay internet).
# Los paquetes van en /node_modules, fuera de tu carpeta: Node los encuentra igual. inotify-tools es para el registro.
FROM node:22-alpine
RUN apk add --no-cache inotify-tools
WORKDIR /paquetes
RUN npm install --no-audit --no-fund --loglevel=error vite@8.3.5 sass@1.106.1 tailwindcss@4.3.3 @tailwindcss/vite@4.3.3 \
    && npm cache clean --force && mv node_modules /node_modules
ENV PATH=/node_modules/.bin:$PATH
WORKDIR /examen
