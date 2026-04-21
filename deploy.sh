#!/usr/bin/env bash
set -euo pipefail

# Deploy to GitHub Pages
# Usage: ./deploy.sh

echo "Building..."
npm run build

echo "Deploying to gh-pages branch..."
cd .vitepress/dist

git init
git add -A
git commit -m "deploy: $(date +%Y-%m-%d\ %H:%M:%S)"

# Replace with your repo URL
git push -f git@github.com:YOUR_USERNAME/hermes-agent-book.git main:gh-pages

cd ..
echo "Deployed!"
