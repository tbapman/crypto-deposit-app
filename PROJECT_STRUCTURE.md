# Project Structure

```
crypto-deposit-app/
├── src/
│   ├── app/                    # Next.js 13+ App Router
│   │   ├── globals.css         # Global styles
│   │   ├── layout.tsx          # Root layout
│   │   └── page.tsx            # Home page
│   ├── components/             # React components
│   │   ├── DepositForm.tsx     # Deposit address display
│   │   └── TransactionList.tsx # Transaction history
│   ├── lib/                    # Utility libraries
│   │   └── mongodb.ts          # MongoDB connection
│   ├── models/                 # MongoDB models
│   │   ├── User.ts             # User schema
│   │   ├── DepositAddress.ts   # Deposit address schema
│   │   └── Transaction.ts      # Transaction schema
│   ├── pages/
│   │   └── api/                # API routes
│   │       ├── users/
│   │       │   └── register.ts # User registration
│   │       ├── deposit/
│   │       │   └── address.ts  # Get deposit address
│   │       └── transactions/
│   │           ├── index.ts    # Get transactions
│   │           └── webhook.ts  # Webhook endpoint
│   ├── services/               # Business logic
│   │   ├── web3Service.ts      # Web3 interactions
│   │   └── worker.ts           # Event listener worker
│   └── types/                  # TypeScript types
│       └── index.ts            # Shared types
├── scripts/                    # Startup scripts
│   ├── start.sh               # Production startup
│   └── dev.sh                 # Development startup
├── docker/                    # Docker configurations
├── .env.example               # Environment template
├── .gitignore                 # Git ignore rules
├── docker-compose.yml         # Docker compose
├── Dockerfile                 # Main app Dockerfile
├── Dockerfile.worker          # Worker Dockerfile
├── next.config.js             # Next.js config
├── package.json               # Dependencies
├── postcss.config.js          # PostCSS config
├── README.md                  # Documentation
├── tailwind.config.js         # Tailwind config
├── tsconfig.json              # TypeScript config
└── vercel.json                # Vercel deployment
```

## Key Files Description

### Core Application
- **`src/app/page.tsx`**: Main application interface with user registration and dashboard
- **`src/components/DepositForm.tsx`**: Displays deposit address and instructions
- **`src/components/TransactionList.tsx`**: Shows transaction history with real-time updates

### Backend API
- **`src/pages/api/users/register.ts`**: User registration endpoint
- **`src/pages/api/deposit/address.ts`**: Get user's deposit address
- **`src/pages/api/transactions/index.ts`**: Get transaction history
- **`src/pages/api/transactions/webhook.ts`**: Webhook for worker notifications

### Services
- **`src/services/web3Service.ts`**: Web3.js integration for blockchain interactions
- **`src/services/worker.ts`**: Background worker for monitoring blockchain events

### Data Models
- **`src/models/User.ts`**: User schema with email and wallet address
- **`src/models/DepositAddress.ts`**: Deposit address management
- **`src/models/Transaction.ts`**: Transaction tracking with status updates

### Configuration
- **`src/lib/mongodb.ts`**: MongoDB connection management
- **`src/types/index.ts`**: TypeScript type definitions
- **`.env.example`**: Environment variables template

### Deployment
- **`docker-compose.yml`**: Multi-service Docker setup
- **`Dockerfile`**: Main application container
- **`Dockerfile.worker`**: Event listener worker container
- **`vercel.json`**: Vercel deployment configuration

## Architecture Flow

1. **User Registration** → Creates user and generates deposit address
2. **Deposit Display** → Shows unique deposit address to user
3. **Blockchain Monitoring** → Worker listens for USDT Transfer events
4. **Transaction Detection** → Worker detects deposits to monitored addresses
5. **Database Update** → Creates transaction records in MongoDB
6. **Frontend Notification** → Webhook notifies frontend of new transactions
7. **Real-time Updates** → Frontend polls for transaction status updates

This structure provides a scalable, maintainable foundation for a production-ready crypto deposit system.