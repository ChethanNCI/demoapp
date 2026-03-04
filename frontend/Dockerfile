# Stage 1: Build React
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Serve with Nginx
FROM nginx:alpine

# Remove default config
RUN rm /etc/nginx/conf.d/default.conf

# Copy build files from Stage 1
# NOTE: Ensure your build output is in /app/build (standard for CRA)
# If using Vite, change this to /app/dist
COPY --from=build /app/build /usr/share/nginx/html

# EXPOSE is just documentation; the config file must actually listen on 80
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]