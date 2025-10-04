#!/bin/bash

# Health Check Testing Script
# Tests the health check endpoint locally before deploying to Railway

set -e

echo "========================================="
echo "Next.js Health Check Testing Script"
echo "========================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if build exists
if [ ! -d ".next/standalone" ]; then
    echo -e "${YELLOW}Standalone build not found. Building...${NC}"
    npm run build
    echo ""
fi

# Check if server.js exists
if [ ! -f ".next/standalone/server.js" ]; then
    echo -e "${RED}Error: .next/standalone/server.js not found${NC}"
    echo "Make sure next.config.js has: output: 'standalone'"
    exit 1
fi

# Check if health route exists
if [ ! -f ".next/standalone/.next/server/app/api/health/route.js" ]; then
    echo -e "${RED}Warning: Health check route not found in standalone build${NC}"
    echo "Path: .next/standalone/.next/server/app/api/health/route.js"
    echo ""
fi

# Set environment variables
export PORT=3000
export NODE_ENV=production
export NEXT_PUBLIC_APP_NAME="Next.js Railway Template"
export NEXT_PUBLIC_APP_VERSION="1.0.0"

echo "Starting Next.js standalone server..."
echo "PORT: $PORT"
echo "NODE_ENV: $NODE_ENV"
echo ""

# Start the server in background
node .next/standalone/server.js &
SERVER_PID=$!

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "Stopping server (PID: $SERVER_PID)..."
    kill $SERVER_PID 2>/dev/null || true
    wait $SERVER_PID 2>/dev/null || true
    echo "Server stopped."
}

trap cleanup EXIT

# Wait for server to start
echo "Waiting for server to start..."
sleep 3

# Test if server is running
if ! ps -p $SERVER_PID > /dev/null; then
    echo -e "${RED}Error: Server failed to start${NC}"
    echo "Check the logs above for errors"
    exit 1
fi

echo -e "${GREEN}Server started successfully (PID: $SERVER_PID)${NC}"
echo ""

# Test health endpoint
echo "Testing health endpoint..."
echo "URL: http://localhost:$PORT/api/health"
echo ""

RESPONSE=$(curl -s -w "\n%{http_code}" http://localhost:$PORT/api/health)
HTTP_CODE=$(echo "$RESPONSE" | tail -n1)
BODY=$(echo "$RESPONSE" | head -n-1)

echo "HTTP Status Code: $HTTP_CODE"
echo "Response Body:"
echo "$BODY" | jq . 2>/dev/null || echo "$BODY"
echo ""

if [ "$HTTP_CODE" = "200" ]; then
    echo -e "${GREEN}✓ Health check passed!${NC}"
    echo ""
    echo "The health endpoint is working correctly."
    echo "You can now deploy to Railway with confidence."
else
    echo -e "${RED}✗ Health check failed!${NC}"
    echo ""
    echo "Expected HTTP 200, got $HTTP_CODE"
    echo "Fix the health endpoint before deploying to Railway."
    exit 1
fi

# Test system endpoint
echo ""
echo "Testing system info endpoint..."
echo "URL: http://localhost:$PORT/api/system"
echo ""

SYSTEM_RESPONSE=$(curl -s -w "\n%{http_code}" http://localhost:$PORT/api/system)
SYSTEM_HTTP_CODE=$(echo "$SYSTEM_RESPONSE" | tail -n1)
SYSTEM_BODY=$(echo "$SYSTEM_RESPONSE" | head -n-1)

echo "HTTP Status Code: $SYSTEM_HTTP_CODE"
echo "Response Body:"
echo "$SYSTEM_BODY" | jq . 2>/dev/null || echo "$SYSTEM_BODY"
echo ""

if [ "$SYSTEM_HTTP_CODE" = "200" ]; then
    echo -e "${GREEN}✓ System endpoint working!${NC}"
else
    echo -e "${YELLOW}⚠ System endpoint returned $SYSTEM_HTTP_CODE${NC}"
fi

echo ""
echo "========================================="
echo "Testing Complete"
echo "========================================="
echo ""
echo "Next steps:"
echo "1. Commit your changes"
echo "2. Push to GitHub"
echo "3. Deploy to Railway"
echo ""
echo "Monitor deployment with:"
echo "  railway logs --deployment"

