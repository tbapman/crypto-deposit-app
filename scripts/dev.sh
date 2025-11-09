#!/bin/bash

# Crypto Deposit App Development Startup Script

echo "🔧 Starting Crypto Deposit Application in Development Mode..."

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

echo "📦 Installing dependencies..."
npm install

echo ""
echo "🚀 Starting development servers..."
echo ""
echo "📱 Frontend (Next.js): http://localhost:3000"
echo "👷 Worker (Event Listener): Monitoring blockchain events"
echo ""
echo "Starting services in parallel..."

# Start services in parallel using background processes
echo "🌐 Starting Next.js development server..."
npm run dev &

# Wait a moment for Next.js to start
sleep 3

echo "👷 Starting event listener worker..."
npm run worker:dev &

echo ""
echo "🎉 Development environment started!"
echo ""
echo "Services running:"
echo "  • Next.js Frontend: http://localhost:3000"
echo "  • Event Listener: Monitoring USDT transfers"
echo ""
echo "Logs will appear above. Press Ctrl+C to stop all services."

# Function to handle cleanup
cleanup() {
    echo ""
    echo "🛑 Shutting down services..."
    kill $(jobs -p) 2>/dev/null
    echo "✅ All services stopped"
    exit 0
}

# Set up signal handlers
trap cleanup SIGINT SIGTERM

# Wait for all background processes
wait