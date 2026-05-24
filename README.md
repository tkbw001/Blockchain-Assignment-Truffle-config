Markdown
# 🚀 Blockchain Assignment: Truffle Configuration

This repository contains a foundational Ethereum smart contract project built using the **Truffle Suite**. It demonstrates a standard project structure for writing, compiling, migrating, and testing smart contracts.

## 📁 Project Structure

* `contracts/`: Directory for Solidity smart contracts (`.sol` files).
* `migrations/`: Directory for scriptable deployment files.
* `test/`: Directory for test files for testing your application and contracts.
* `build/`: Directory where the compiled contract artifacts (ABI) are stored.
* `truffle-config.js`: The central configuration file for setting up networks (e.g., local Ganache, testnets, mainnet) and compiler options.

## 🛠️ Tech Stack

* **Truffle:** Development environment and testing framework for EVM-compatible blockchains.
* **Solidity:** Object-oriented programming language for writing smart contracts.
* **Ganache:** Personal blockchain for local Ethereum development.

## ⚙️ How to Run Locally

### Prerequisites
Make sure you have Node.js installed, then install Truffle globally:
```bash
npm install -g truffle
Commands
Compile Contracts:

Bash
truffle compile
Deploy/Migrate (Requires a local blockchain like Ganache running):

Bash
truffle migrate
Run Tests:

Bash
truffle test
🤝 Author
Developed as part of a Computer Science Blockchain assignment.
