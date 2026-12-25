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

# Next.js embeds this public URL in the browser bundle.
ARG NEXT_PUBLIC_API_URI
RUN test -n "$NEXT_PUBLIC_API_URI" || (echo "NEXT_PUBLIC_API_URI is required" >&2 && exit 1)

# Build the Next.js app
RUN npm run build

# Expose port 3000
EXPOSE 3000

# Start the app
CMD npm start
