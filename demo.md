# Demo Guide: Crypto Deposit App

## Quick Start

### 1. Setup Environment
```bash
# Copy environment template
cp .env.example .env.local

# Edit .env.local with your configuration:
MONGODB_URI=mongodb://localhost:27017/crypto-deposit
WEB3_PROVIDER_URL=https://mainnet.infura.io/v3/your-project-id
USDT_CONTRACT_ADDRESS=0xdAC17F958D2ee523a2206206994597C13D831ec7
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-random-secret-key
```

### 2. Start Development Environment
```bash
# Option A: Use the development script
./scripts/dev.sh

# Option B: Manual start
npm run dev &          # Start Next.js frontend
npm run worker:dev &   # Start blockchain event listener
```

### 3. Access the Application
- **Frontend**: http://localhost:3000
- **API**: http://localhost:3000/api

## Features Demo

### User Registration
1. Open http://localhost:3000
2. Fill in email and wallet address
3. Click "Create Account & Get Deposit Address"
4. System generates a unique deposit address

### Deposit Process
1. After registration, you'll see your deposit address
2. Copy the address and use it for USDT deposits
3. The system automatically monitors blockchain for transfers
4. Transactions appear in real-time on the Transactions tab

### Real-time Monitoring
- Worker service listens for USDT Transfer events
- Automatically creates transaction records
- Updates confirmation counts
- Sends webhook notifications

## API Endpoints

### Register User
```bash
curl -X POST http://localhost:3000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "walletAddress": "0x1234567890123456789012345678901234567890"
  }'
```

### Get Deposit Address
```bash
curl "http://localhost:3000/api/deposit/address?userId=<user-id>"
```

### Get Transactions
```bash
curl "http://localhost:3000/api/transactions?userId=<user-id>&page=1&limit=10"
```

## Production Deployment

### Docker
```bash
# Build and run with Docker Compose
docker-compose up --build

# Or build individual containers
docker build -t crypto-deposit-app .
docker build -f Dockerfile.worker -t crypto-deposit-worker .
```

### Vercel
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on git push

## Architecture Overview

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Frontend      │    │   API Routes     │    │   Worker        │
│   (Next.js)     │◄──►│   (Next.js)      │◄──►│   (Node.js)     │
│                 │    │                  │    │                 │
│ • User Interface│    │ • User Register  │    │ • Event Listener│
│ • Real-time UI  │    │ • Address Mgmt   │    │ • Web3 Monitor  │
│ • WebSocket     │    │ • Transactions   │    │ • DB Updates    │
└─────────────────┘    └──────────────────┘    └─────────────────┘
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────────────────────────────────────────────────────┐
│                       MongoDB Database                          │
│                                                                 │
│ • Users Collection                                              │
│ • Deposit Addresses Collection                                  │
│ • Transactions Collection                                       │
└─────────────────────────────────────────────────────────────────┘
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Ethereum Blockchain                          │
│                                                                 │
│ • USDT Contract (ERC20)                                         │
│ • Transfer Events                                               │
│ • Transaction Confirmations                                     │
└─────────────────────────────────────────────────────────────────┘
```

## Security Features

- Input validation on all API endpoints
- Address format validation
- Duplicate transaction prevention
- Secure Web3 provider connections
- Environment variable protection

## Monitoring & Logging

- Console logs for development
- Transaction status tracking
- Error handling with detailed messages
- Webhook notifications for real-time updates

This demo showcases a complete ERC20 USDT deposit system with real-time blockchain monitoring and a modern web interface.