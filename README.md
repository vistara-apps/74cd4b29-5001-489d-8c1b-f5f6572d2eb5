# TokenForge - Base Mini App

A comprehensive platform for creators to easily generate, deploy, and manage custom tokens on the Base network, ideal for pre-sales and airdrops for their communities.

## Features

### 🚀 Core Features
- **No-Code Token Creator**: Generate standard ERC-20 token contracts without writing code
- **Pre-Sale & Airdrop Campaign Manager**: Tools to run compliant token sales and targeted airdrops
- **In-App Token Integration SDK**: Easy-to-implement tools for adding token functionality
- **Token Holder Dashboard**: Simple interface for users to view and manage their owned tokens

### 🎨 Design System
- **Dark Theme**: Modern dark UI with blue/teal accent colors
- **Mobile-First**: Responsive design optimized for all devices
- **Smooth Animations**: Polished interactions with 200-300ms transitions
- **Glass Morphism**: Beautiful card designs with backdrop blur effects

### 🔧 Technical Stack
- **Next.js 15**: App Router with TypeScript
- **Base Network**: Built specifically for Base blockchain
- **OnchainKit**: Coinbase's toolkit for Web3 integration
- **MiniKit**: Farcaster Frame integration
- **Tailwind CSS**: Utility-first styling with custom design tokens

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Base network wallet (MetaMask, Coinbase Wallet, etc.)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd tokenforge-base-miniapp
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Main dashboard page
│   ├── providers.tsx      # MiniKit and OnchainKit providers
│   └── globals.css        # Global styles and design tokens
├── components/            # Reusable UI components
│   ├── ui/               # Base UI components
│   ├── layout/           # Layout components (Sidebar, Header)
│   ├── dashboard/        # Dashboard-specific components
│   └── forms/            # Form components
├── lib/                  # Utilities and types
│   ├── types.ts          # TypeScript type definitions
│   ├── utils.ts          # Utility functions
│   └── constants.ts      # App constants and mock data
└── public/               # Static assets
```

## Key Components

### Data Models
- **User**: Farcaster-integrated user profiles
- **TokenProject**: Custom token contracts and metadata
- **PresaleCampaign**: Token pre-sale configurations
- **AirdropCampaign**: Airdrop distribution campaigns
- **AirdropRecipient**: Individual airdrop recipients

### UI Components
- **FrameWrapper**: Farcaster Frame integration
- **TokenInput**: Specialized input for token parameters
- **Button**: Multi-variant button component
- **Card**: Glass morphism card designs
- **ProgressBar**: Campaign progress visualization
- **MetricCard**: Dashboard metrics display

## Features in Detail

### Token Creation
- User-friendly form for token parameters
- Real-time validation and preview
- Gas estimation and deployment status
- Contract verification on Base network

### Pre-Sale Management
- Configurable sale parameters (price, duration, caps)
- Whitelist management
- Real-time sales tracking
- Automatic token distribution

### Airdrop Campaigns
- Bulk recipient management
- Scheduled distribution
- Progress tracking
- Failure handling and retry logic

### Dashboard Analytics
- Project overview and metrics
- Campaign performance tracking
- Token holder analytics
- Transaction history

## Base Mini App Integration

This app is built as a Base Mini App with Farcaster Frame support:

- **MiniKit Integration**: Uses `@coinbase/onchainkit/minikit` for Frame actions
- **Wallet Connection**: OnchainKit wallet components
- **Identity Management**: Farcaster profile integration
- **Frame Actions**: Post actions for token creation and management

## Development

### Available Scripts
- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run start`: Start production server
- `npm run lint`: Run ESLint

### Environment Variables
- `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: OnchainKit API key
- `NEXT_PUBLIC_CHAIN_ID`: Base network chain ID (8453)
- `NEXT_PUBLIC_RPC_URL`: Base RPC endpoint

## Deployment

The app is optimized for deployment on Vercel or similar platforms that support Next.js 15.

1. Build the application:
```bash
npm run build
```

2. Deploy to your preferred platform
3. Configure environment variables in production

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Create an issue on GitHub
- Join our Discord community
- Email: support@tokenforge.app

---

Built with ❤️ for the Base ecosystem
