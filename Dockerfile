# Use Node.js LTS
FROM node:20-slim

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install production dependencies
RUN npm install --omit=dev

# Copy the rest of the application
COPY . .

# Build the frontend (Requires devDependencies, so we might need a multi-stage build or keep them for build)
# Actually, I'll assume the user has built the project locally or I'll build it here.
# To keep it clean, let's do a multi-stage build if needed, but for now, simple copy of dist is fine if I build it locally.
# However, for 100% otonomy, let's build it inside.

# Re-install all dependencies for build phase
RUN npm install

# Build frontend
RUN npm run build

# Expose port
EXPOSE 8080
ENV PORT 8080

# Start server
CMD ["node", "src/server/index.js"]
