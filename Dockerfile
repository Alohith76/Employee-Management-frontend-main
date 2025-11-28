# Stage 1: Build React app
FROM node:18-alpine as build

# Set working directory
WORKDIR /app

# Copy project files
COPY . .

# Install dependencies and build the app
RUN npm install && npm run build

# Stage 2: Serve the app with Nginx
FROM nginx:alpine

# Copy built React files to Nginx html directory
COPY --from=build /app/dist /usr/share/nginx/html

# Expose port 5173 for the frontend
EXPOSE 5173

# Start Nginx server
CMD ["nginx", "-g", "daemon off;"]
