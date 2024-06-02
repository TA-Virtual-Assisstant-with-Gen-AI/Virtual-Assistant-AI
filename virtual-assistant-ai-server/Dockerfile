# Use an official Node.js runtime as a parent image
FROM node:20-alpine

# Set the working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

RUN npm run build

# Rebuild native dependencies
# RUN npm rebuild bcrypt --build-from-source

# Copy entrypoint.sh and make it executable
COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

RUN echo "Listing files in /usr/src/app before copying entrypoint.sh:" && ls -l

# Expose port
EXPOSE 8080

# Start the app
# ENTRYPOINT ["./app/entrypoint.sh"]
# RUN npx prisma generate
# RUN npx prisma migrate dev

CMD ["sh", "-c", "npx prisma migrate reset --force && npx prisma generate && npx prisma migrate dev --name 'migrate' && npm run start"]

