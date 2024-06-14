# Use a base Docker image with Node.js 16
FROM node:20-alpine

# Set the working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of your app's source code
COPY . .

# Set the environment variable
ENV NEXT_PUBLIC_API_URI=http://35.202.60.199:8080

# Build the Next.js app
RUN npm run build

# Expose port 3000
EXPOSE 3000

# Start the app
CMD npm start
