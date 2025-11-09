# Crypto Deposit App

A full-stack Next.js application for ERC20 USDT deposits with real-time blockchain event monitoring.

## Features

- **ERC20 USDT Deposit**: Secure deposit system for USDT tokens
- **Real-time Monitoring**: Web3 event listener for instant transaction detection
- **MongoDB Integration**: Store users, addresses, and transaction records
- **TypeScript**: Fully typed for better development experience
- **Responsive UI**: Modern Tailwind CSS interface
- **Docker Support**: Easy deployment with Docker
- **Vercel Ready**: Optimized for serverless deployment

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, MongoDB, Mongoose
- **Blockchain**: Web3.js, Ethers.js
- **Deployment**: Docker, Vercel, MongoDB Atlas

## Quick Start

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- Infura/Alchemy account for Web3 provider

### Installation

1. **Clone and install dependencies:**
   ```bash
   git clone <repository-url>
   cd crypto-deposit-app
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` with your configuration:
   ```env
   MONGODB_URI=mongodb://localhost:27017/crypto-deposit
   WEB3_PROVIDER_URL=https://mainnet.infura.io/v3/your-project-id
   USDT_CONTRACT_ADDRESS=0xdAC17F958D2ee523a2206206994597C13D831ec7
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-secret-key
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Start the event listener worker (in a separate terminal):**
   ```bash
   npm run worker:dev
   ```

## Deployment

### Vercel Deployment

1. **Prepare for Vercel:**
   ```bash
   npm run build
   ```

2. **Deploy to Vercel:**
   ```bash
   npx vercel --prod
   ```

3. **Set environment variables in Vercel dashboard:**
   - `MONGODB_URI`: Your MongoDB Atlas connection string
   - `WEB3_PROVIDER_URL`: Your Infura/Alchemy URL
   - `USDT_CONTRACT_ADDRESS`: USDT contract address
   - `NEXTAUTH_URL`: Your Vercel app URL
   - `NEXTAUTH_SECRET`: Random secret key

### Docker Deployment

1. **Build and run with Docker:**
   ```bash
   docker-compose up --build
   ```

2. **Or build manually:**
   ```bash
   docker build -t crypto-deposit-app .
   docker run -p 3000:3000 --env-file .env crypto-deposit-app
   ```

## Architecture

### Core Components

1. **Frontend (Next.js)**
   - User registration and authentication
   - Deposit address management
   - Real-time transaction monitoring
   - Responsive UI components

2. **API Routes (Next.js)**
   - User registration (`/api/users/register`)
   - Deposit address retrieval (`/api/deposit/address`)
   - Transaction history (`/api/transactions`)
   - Webhook endpoints (`/api/transactions/webhook`)

3. **Event Listener Worker**
   - Monitors USDT Transfer events
   - Updates transaction status in real-time
   - Calls webhooks for frontend notifications

4. **Database (MongoDB)**
   - Users collection
   - Deposit addresses collection
   - Transactions collection

### Blockchain Integration

- **USDT Contract**: Monitors Transfer events on Ethereum mainnet
- **Web3 Provider**: Uses Infura/Alchemy for reliable node access
- **Event Processing**: Real-time detection and confirmation tracking
- **Security**: Address validation and duplicate transaction prevention

## API Documentation

### User Registration
```http
POST /api/users/register
Content-Type: application/json

{
  "email": "user@example.com",
  "walletAddress": "0x..."
}
```

### Get Deposit Address
```http
GET /api/deposit/address?userId=<user-id>
```

### Get Transactions
```http
GET /api/transactions?userId=<user-id>&page=1&limit=10
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `MONGODB_URI` | MongoDB connection string | Yes |
| `WEB3_PROVIDER_URL` | Web3 provider URL (Infura/Alchemy) | Yes |
| `USDT_CONTRACT_ADDRESS` | USDT contract address | Yes |
| `NEXTAUTH_URL` | Application base URL | Yes |
| `NEXTAUTH_SECRET` | Secret for NextAuth | Yes |

## Development

### Running Tests
```bash
npm test
```

### Building for Production
```bash
npm run build
```

### Linting
```bash
npm run lint
```

## Security Considerations

- Always use HTTPS in production
- Validate all user inputs
- Use secure Web3 providers
- Implement rate limiting
- Monitor for suspicious activity
- Keep dependencies updated

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details.