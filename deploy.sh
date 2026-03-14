#!/bin/bash
# GitHub Pages Deployment Script
# Quick setup for pushing portfolio to GitHub Pages

echo "╔═══════════════════════════════════════════════════════════╗"
echo "║   Pradeep Kumar | Portfolio → GitHub Pages                ║"
echo "║   Automated Deployment Script                             ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git first."
    exit 1
fi

echo "📋 Enter your GitHub username (for yourusername.github.io):"
read github_username

if [ -z "$github_username" ]; then
    echo "❌ GitHub username cannot be empty!"
    exit 1
fi

repo_name="${github_username}.github.io"
repo_url="https://github.com/${github_username}/${repo_name}.git"

echo ""
echo "🔍 Repository Details:"
echo "   Username: $github_username"
echo "   Repo: $repo_name"
echo "   URL: $repo_url"
echo ""

# Initialize git if needed
if [ ! -d ".git" ]; then
    echo "🔧 Initializing Git repository..."
    git init
    echo "✅ Git initialized"
fi

# Add remote if it doesn't exist
if ! git remote get-url origin > /dev/null 2>&1; then
    echo "🔧 Adding remote repository..."
    git remote add origin "$repo_url"
    echo "✅ Remote added"
else
    echo "🔄 Remote already exists"
fi

# Stage all files
echo "📦 Staging files..."
git add .
echo "✅ Files staged"

# Check if there are changes to commit
if git diff --cached --quiet; then
    echo "ℹ️  No changes to commit"
else
    echo "💬 Enter commit message (default: 'Update portfolio'):"
    read commit_msg
    commit_msg=${commit_msg:-"Update portfolio"}
    
    git commit -m "$commit_msg"
    echo "✅ Changes committed"
fi

# Ensure main branch
echo "🌿 Switching to main branch..."
git branch -M main
echo "✅ On main branch"

# Push to GitHub
echo "🚀 Pushing to GitHub..."
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "╔═══════════════════════════════════════════════════════════╗"
    echo "║   ✅ DEPLOYMENT SUCCESSFUL!                              ║"
    echo "╚═══════════════════════════════════════════════════════════╝"
    echo ""
    echo "📍 Your site will be live at:"
    echo "   https://${github_username}.github.io"
    echo ""
    echo "⏱️  Please wait 1-2 minutes for GitHub Pages to build..."
    echo ""
    echo "📖 Next steps:"
    echo "   1. Go to your repository settings on GitHub"
    echo "   2. Enable GitHub Pages with main branch"
    echo "   3. Visit your site URL above"
    echo ""
    echo "💡 Tip: To update in the future, just run:"
    echo "   git add . && git commit -m 'message' && git push"
    echo ""
else
    echo ""
    echo "❌ Push failed! Check your GitHub credentials and try again."
    exit 1
fi
