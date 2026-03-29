# KiiChain Fullstack Dapp Demo

This project consists of a Smart Contract (backend) and a React Frontend.

## Structure
- `/backend`: Hardhat project for KiiChain.
- `/frontend`: React + Vite project for the DApp UI.

## Getting Started

### 1. Smart Contract (Backend)
1. Go to `backend/` and install deps: `npm install`.
2. Update `.env` with your `PRIVATE_KEY`.
3. Compile: `npx hardhat compile`.
4. Deploy: `npx hardhat run scripts/deploy.ts --network kiichain`.
   - *Note the deployed contract address!*

### 2. Frontend
1. Go to `frontend/` and install deps: `npm install`.
2. Open `src/App.tsx` and paste your deployed contract address in `CONTRACT_ADDRESS`.
3. Run the Dapp: `npm run dev`.

## Network Info
- **KiiChain Oro Testnet**
- **Chain ID**: 1336
- **RPC**: https://json-rpc.uno.sentry.testnet.v3.kiivalidator.com/
