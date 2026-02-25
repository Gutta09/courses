#!/bin/bash
set -e

echo "Installing dependencies..."
npm install

echo "Generating Prisma Client..."
npx prisma generate

echo "Pushing database schema..."
npx prisma db push --skip-generate

echo "Building Next.js..."
npm run build

echo "Build complete!"
