#!/bin/bash

echo "🚀 ViralThread AI Deployment Script"
echo "===================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

echo "✅ Node.js version: $(node -v)"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed."
    exit 1
fi

echo "✅ npm version: $(npm -v)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed"
echo ""

# Check for environment variables
if [ ! -f .env.local ]; then
    echo "⚠️  .env.local not found. Creating from .env.example..."
    cp .env.example .env.local
    echo "⚠️  Please update .env.local with your actual credentials before deploying!"
    echo ""
fi

# Build the project
echo "🔨 Building the project..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed"
    exit 1
fi

echo "✅ Build successful"
echo ""

# Check if Vercel CLI is installed
if command -v vercel &> /dev/null; then
    echo "🚀 Deploying to Vercel..."
    vercel --prod
else
    echo "ℹ️  Vercel CLI not installed. To deploy:"
    echo "   1. Install Vercel CLI: npm i -g vercel"
    echo "   2. Run: vercel"
    echo ""
    echo "Or deploy manually:"
    echo "   1. Push to GitHub"
    echo "   2. Import project on vercel.com"
    echo "   3. Add environment variables"
    echo "   4. Deploy"
fi

echo ""
echo "✨ Deployment preparation complete!"
