# FairTix 🎫

### Blockchain-Based Fair Ticketing System

[![Blockchain](https://img.shields.io/badge/Blockchain-Polygon-8247E5)](https://polygon.technology/)
[![Smart Contracts](https://img.shields.io/badge/Smart%20Contracts-Solidity-363636)](https://soliditylang.org/)

> A revolutionary event ticketing platform that eliminates scalping, ensures fair resale practices, and guarantees artists receive their rightful share of secondary market revenue.

---

## 🎯 Problem Statement

Current event ticketing platforms face critical challenges:

- **Scalping & Bot Exploitation**: Tickets are bought in bulk by bots and resold at inflated prices
- **Price Gouging**: Genuine fans are unable to purchase tickets at face value
- **Artist Exploitation**: Artists receive no compensation from secondary market sales
- **Lack of Transparency**: No visibility into ticket ownership and transaction history
- **Fraud & Counterfeiting**: Fake tickets continue to plague the industry

## 💡 Our Solution

FairTix leverages blockchain technology to create a transparent, secure, and fair ticketing ecosystem:

### Key Benefits

✅ **Fairness for Fans** - Resale price caps prevent excessive markup  
✅ **Transparency** - All transactions recorded on an immutable public ledger  
✅ **Artist Support** - Automatic royalty payments on secondary sales  
✅ **Security** - NFT-based tickets eliminate counterfeiting  
✅ **Fraud Prevention** - Dynamic QR codes prevent screenshot abuse

---

## 🏗️ System Architecture

```
┌─────────────────┐
│  Mobile App     │
│  (React Native) │
└────────┬────────┘
         │
         ↓
┌─────────────────┐
│  Backend API    │
│  (Node.js)      │
└────────┬────────┘
         │
         ↓
┌─────────────────┐
│  Smart Contracts│
│  (Solidity)     │
└─────────────────┘
```

### Components

**📱 Mobile Application**
- Cross-platform Android app
- Integrated secure digital wallet
- Dynamic QR code generation for event entry
- Intuitive marketplace interface

**⚙️ Backend Server**
- RESTful API for app-blockchain communication
- User authentication & event management
- MongoDB database for off-chain data
- Blockchain interaction service

**⛓️ Blockchain Layer**
- EVM-compatible blockchain (Polygon/Arbitrum)
- ERC-721 NFT standard for unique tickets
- Smart contracts for marketplace rules and royalties
- EIP-2981 NFT Royalty Standard implementation

---

## ✨ Core Features

### 🎟️ NFT-Based Tickets
Each ticket is minted as a unique NFT, providing cryptographic proof of ownership and eliminating counterfeiting.

### 💰 Capped Resale Marketplace
- Automated price cap enforcement (e.g., 200% of original price)
- Original price stored in NFT metadata
- Smart contract validation prevents price manipulation

### 🎨 Artist Royalty System
- Automatic royalty distribution on resales
- Configurable royalty percentage (e.g., 10%)
- Instant, transparent payments to artist wallets

### 🔐 Secure Event Check-in
- Dynamic QR codes that refresh every 30 seconds
- Real-time blockchain verification
- Screenshot-proof authentication

---

## 🛠️ Technology Stack

| Component | Technology | Purpose |
|-----------|-----------|---------|
| **Mobile App** | React Native / Flutter | Cross-platform mobile development |
| **Backend** | Node.js (Express.js) | API server with web3 support |
| **Database** | MongoDB | Off-chain data storage |
| **Blockchain** | Polygon / Arbitrum | Low-cost, high-speed transactions |
| **Smart Contracts** | Solidity | Blockchain logic implementation |
| **Development** | Hardhat / Truffle | Smart contract tooling |
| **Web3 Libraries** | Ethers.js / Web3.js | Blockchain interaction |

---

## 🔄 User Flow

1. **Event Creation** → Artist/organizer creates event with pricing and royalty settings
2. **Primary Sale** → Fan purchases tickets via the mobile app
3. **NFT Minting** → Backend triggers smart contract to mint NFT ticket
4. **Ticket Ownership** → NFT transferred to fan's in-app wallet
5. **Resale (Optional)** → Fan lists ticket on marketplace within price cap
6. **Secondary Purchase** → Another fan buys resold ticket with automatic royalty split
7. **Event Entry** → Dynamic QR code scanned for secure venue access

---

## 📡 API Overview

### Core Endpoints

**User Management**
- `POST /users/register` - Register new user
- `POST /users/login` - Authenticate user

**Events**
- `GET /events` - List all available events
- `GET /events/:id` - Get event details

**Ticketing**
- `POST /tickets/purchase` - Purchase primary ticket
- `GET /wallet/tickets` - View owned NFT tickets

**Marketplace**
- `POST /marketplace/sell` - List ticket for resale
- `POST /marketplace/buy` - Purchase resold ticket

---

## 🗄️ Database Schema

### Users
- `user_id` (PK)
- `username`, `email`, `password_hash`
- `wallet_address`

### Events
- `event_id` (PK)
- `event_name`, `artist_name`, `date`, `venue`
- `ticket_price`, `resale_cap_multiplier`
- `royalty_percentage`, `artist_wallet_address`

### Tickets
- `ticket_id` (PK)
- `event_id` (FK), `owner_user_id` (FK)
- `nft_token_id`, `original_price`
- `purchase_date`

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- MongoDB
- MetaMask or similar Web3 wallet
- Polygon/Arbitrum testnet access

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/fairtix.git

# Install backend dependencies
cd fairtix/backend
npm install

# Install mobile app dependencies
cd ../mobile
npm install

# Deploy smart contracts
cd ../contracts
npx hardhat compile
npx hardhat deploy --network polygon
```

### Environment Variables

```env
MONGODB_URI=your_mongodb_connection_string
BLOCKCHAIN_RPC_URL=your_rpc_endpoint
CONTRACT_ADDRESS=deployed_contract_address
PRIVATE_KEY=your_wallet_private_key
```

---

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🎓 Project Information

**Project:** Inter IIT Tech Meet 14.0 - Software Domain Mock Problem Statement

**Institution:** [Indian Institute of Technology (IIT), Jodhpur]

---

## 🙏 Acknowledgments

- Built for Inter IIT Tech Meet 14.0
- Inspired by the need for fair and transparent ticketing

---