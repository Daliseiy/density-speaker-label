# Use Node.js official image
FROM node:20

# Set working directory
WORKDIR /app

# Copy only package.json and package-lock.json first for layer caching
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the code
COPY . .
# Default command (overridden by docker-compose in development)
CMD ["npm", "run", "start:dev"]
