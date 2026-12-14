require('@nomiclabs/hardhat-waffle');
require('dotenv').config();

// Credentials are read from environment variables (see .env.example).
// NEVER hard-code a private key or commit a .env / .secret file.
const { NEXT_PUBLIC_ALCHEMY_API_URL, PRIVATE_KEY } = process.env;

const accounts = PRIVATE_KEY
  ? [PRIVATE_KEY.startsWith('0x') ? PRIVATE_KEY : `0x${PRIVATE_KEY}`]
  : [];

module.exports = {
  // Local in-process network by default, so `npx hardhat test` never touches a live chain.
  // Deploy to the live network explicitly: npx hardhat run scripts/deploy.js --network matic
  defaultNetwork: 'hardhat',
  networks: {
    hardhat: {},
    ...(NEXT_PUBLIC_ALCHEMY_API_URL
      ? { matic: { url: NEXT_PUBLIC_ALCHEMY_API_URL, accounts } }
      : {}),
  },
  solidity: '0.8.4',
};
