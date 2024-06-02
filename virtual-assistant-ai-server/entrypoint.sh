#!/bin/bash

echo "Generating Prisma client..."

# Exit immediately if a command exits with a non-zero status
set -e

# Generate Prisma client based on the updated schema
echo "Generating Prisma client..."
npx prisma generate

# Migrate Prisma schema to the actual database
echo "Migrating database..."
npx prisma migrate dev

# Open Prisma Studio
echo "Starting Prisma Studio..."
# npx prisma studio

# Execute the command passed to the Docker container
# exec "npm run start"
