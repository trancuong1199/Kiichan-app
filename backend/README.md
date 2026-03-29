# KiiChain Project

This project is set up to interact with KiiChain Oro Testnet.

## Setup

1. Modify `.env` with your actual private key:
   ```env
   PRIVATE_KEY=your_private_key_here
   ```
2. Request some Kii tokens from the faucet if needed.

## Commands

- **Compile**: `npx hardhat compile`
- **Deploy**: 
  - Using script: `npx hardhat run scripts/deploy.ts --network kiichain`
  - Using Ignition: `npx hardhat ignition deploy ignition/modules/Counter.ts --network kiichain`

## Network Info (KiiChain Oro Testnet)

- **RPC URL**: `https://json-rpc.uno.sentry.testnet.v3.kiivalidator.com/`
- **Chain ID**: 1336
- **Solidity**: 0.8.20 (EVM: london)
