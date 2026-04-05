# Use a Node.js base image for the build stage
FROM node:14-alpine AS build

# Set the working directory
WORKDIR /app

# Copy the package.json and package-lock.json files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy the application code
COPY . .

# Build the React app
RUN npm run build

# Use a lightweight Node.js base image for the production stage
FROM node:14-alpine

# Set the working directory
WORKDIR /app

# Copy the built React app from the build stage
COPY --from=build /app/build ./build

# Copy the server code
COPY server.js .

# Install only production dependencies
RUN npm ci --only=production

# Set the environment variables
ENV NODE_ENV=production
ENV MONGO_URI=$MONGO_URI
ENV JWT_SECRET=$JWT_SECRET

# Expose the port the app will run on
EXPOSE 3000

# Start the server
CMD ["node", "server.js"]