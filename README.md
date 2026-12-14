# CryptoKart

CryptoKart is a decentralised NFT marketplace where users can mint NFTs, list them for sale, and buy them with MATIC through MetaMask.
An ERC-721 smart contract handles ownership and escrow, with a seller-set price on each item and a flat listing fee paid to the marketplace owner.

> **B.Tech CSE final-year project** · Krishna Engineering College (affiliated to AKTU) · Academic year 2022–23
> **Supervisor:** Ms. Vaishali Puranik

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | Next.js 12, React 17, Tailwind CSS, next-themes |
| Smart contract | Solidity 0.8.4, OpenZeppelin (ERC-721 URI Storage), Hardhat |
| Web3 | ethers.js, Web3Modal, MetaMask |
| Storage | IPFS via NFT.Storage (images and metadata) |
| Network | Polygon Mumbai testnet (see the note below) |

## Features

All features below are implemented in the code in this repository.

- **Wallet connection**: connect a MetaMask wallet; the connected account is shown in the navbar.
- **Mint and list in one step**: upload an image (drag and drop, image files up to 5 MB), enter a name, description and price. The image and metadata are stored on IPFS and a single transaction mints the ERC-721 token and lists it on the marketplace. While listed, the contract holds the token in escrow.
- **Pricing and listing fee**: the seller sets the price. Each listing or re-listing requires a flat listing fee (0.025 MATIC by default), which the marketplace owner can change with `updateListingPrice`.
- **Browse the marketplace**: the home page shows all NFTs currently for sale, with search by name and sorting (recently added, price low to high, price high to low).
- **Top sellers**: a ranking of sellers computed from the prices of their currently listed items.
- **NFT details and purchase**: a details page with a checkout modal. A buyer pays the asking price and the token is transferred to the buyer; the listing fee goes to the marketplace owner. You cannot buy your own listing.
- **My NFTs** and **Listed NFTs**: pages showing the NFTs you own and the NFTs you currently have listed.
- **Resell**: an owner can re-list an NFT they bought at a new price.
- **Light / dark theme** toggle.

### Not implemented (future work)

- Creator royalties on resales (for example via ERC-2981). Only the flat listing fee exists today.
- Automated tests for the marketplace contract. `test/sample-test.js` is Hardhat's unmodified template test (for a `Greeter` contract that does not exist here), so `npx hardhat test` currently fails; the contract itself compiles cleanly.

## Project structure

```
contracts/    Solidity smart contract (NFTMarketplace.sol)
pages/        Next.js pages: home, create-nfts, nft-details, my-nfts, listed-nfts, resell-nft
components/   Reusable React UI components (Navbar, NFTCard, Modal, Banner, ...)
context/      NFTContext (all blockchain / IPFS logic), contract address and ABI
scripts/      deploy.js, Hardhat deployment script
test/         Hardhat tests
utils/        Helpers (address shortening, top-seller aggregation)
assets/       Images and icons
styles/       Global styles (Tailwind)
```

## Getting started

### Prerequisites

- Node.js 18 and npm
- [MetaMask](https://metamask.io/) browser extension
- An RPC endpoint for a Polygon testnet (for example from [Alchemy](https://www.alchemy.com/)) and test MATIC from a faucet
- An [NFT.Storage](https://nft.storage/) API token for IPFS uploads

### 1. Install

```bash
git clone https://github.com/MahijithMenon/CryptoKart.git
cd CryptoKart
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env` with your own values (see the comments in `.env.example`):

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_ALCHEMY_API_URL` | Polygon testnet RPC URL used by Hardhat and the frontend |
| `NEXT_PUBLIC_NFT_STORAGE_TOKEN` | NFT.Storage token for IPFS uploads |
| `PRIVATE_KEY` | Private key of a **fresh throwaway testnet wallet** used for deployment |

`.env` is git-ignored. Never commit it, and never use a wallet that holds real funds.

### 3. Compile the contract

```bash
npx hardhat compile
```

(`npx hardhat test` is wired up, but the only test file is the unmodified Hardhat template and does not apply to this contract; see *Not implemented* above.)

### 4. Deploy the contract

```bash
npx hardhat run scripts/deploy.js --network matic
```

The script prints the deployed address. Then update the frontend:

1. Set `MarketAddress` in `context/constants.js` to the new address.
2. Copy the compiled ABI file: `artifacts/contracts/NFTMarketplace.sol/NFTMarketplace.json` → `context/NFTMarketplace.json`.

### 5. Run the frontend

```bash
npm run dev
```

Open <http://localhost:3000>, connect MetaMask on the same network you deployed to, and start minting.

## Note on Polygon Mumbai

This project was built and deployed on the **Polygon Mumbai testnet**, which has since been **deprecated** (replaced by Polygon Amoy). The contract address currently in `context/constants.js` points to a Mumbai deployment that is no longer reachable, so to run the app yourself, deploy to a live testnet such as Polygon Amoy by setting `NEXT_PUBLIC_ALCHEMY_API_URL` to that network's RPC URL and following the steps above.

## Author

**Mahijith K Menon**
