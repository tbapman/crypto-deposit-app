#!/bin/bash

# Crypto Deposit App Startup Script

echo "🚀 Starting Crypto Deposit Application..."

# Check if .env file exists
if [ ! -f .env.local ]; then
    echo "⚠️  .env.local file not found. Creating from template..."
    cp .env.example .env.local
    echo "📝 Please edit .env.local with your configuration before starting the application."
    exit 1
fi

# Load environment variables
set -a
source .env.local
set +a

# Check required environment variables
required_vars=("MONGODB_URI" "WEB3_PROVIDER_URL" "USDT_CONTRACT_ADDRESS" "NEXTAUTH_URL")

for var in "${required_vars[@]}"; do
    if [ -z "${!var}" ]; then
        echo "❌ Required environment variable $var is not set"
        exit 1
    fi
done

echo "✅ Environment variables validated"

# Start the application
echo "📦 Installing dependencies..."
npm install

echo "🔨 Building application..."
npm run build

echo "🌐 Starting Next.js application..."
npm start &

# Wait a bit for the main app to start
sleep 5

echo "👷 Starting event listener worker..."
npm run worker &

echo ""
echo "🎉 Application started successfully!"
echo ""
echo "📱 Frontend: http://localhost:3000"
echo "🔧 API: http://localhost:3000/api"
echo "👷 Worker: Monitoring blockchain events"
echo ""
echo "Press Ctrl+C to stop all services"

# Wait for all background processes
wait