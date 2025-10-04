#!/bin/bash
echo "=== Railway Deployment Diagnostics ==="
echo ""
echo "Link your project to Railway if not already done:"
echo "railway link"
echo "1. Checking environment variables..."
railway variables
echo ""
echo "2. Getting latest deployment logs (including startup)..."
railway logs --deployment
echo ""
echo "3. Checking service status..."
railway status
