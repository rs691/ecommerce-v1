# Woodlore AI

This is a Next.js e-commerce application for custom wood designs, featuring an AI assistant for customer support.

## Getting Started

First, install the dependencies:

```bash
npm install
```

Next, create a `.env.local` file by copying the `.env.example` file and fill in your environment variables:

```bash
cp .env.example .env.local
```

You will need to add your Stripe API keys to this file to enable checkout functionality.

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## Core Features

- **Product Catalog**: Browse and view custom wood designs and projects.
- **AI Assistant**: An AI tool to help customers navigate the app and answer questions.
- **Custom Design Inquiry**: A form for customers to submit inquiries for custom projects.
- **Shopping Cart**: Full shopping cart functionality with Stripe integration.
- **GitHub Workflow**: A CI/CD pipeline for automatic deployments to Firebase App Hosting.
