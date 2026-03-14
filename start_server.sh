#!/bin/bash
# Portfolio Website - Local Server Launch Script
# macOS/Linux

# Change to portfolio directory
cd "$(dirname "$0")"

echo "🚀 Starting Portfolio Website Local Server..."
echo ""
echo "🎨 Portfolio Website"
echo "===================="
echo "📍 URL: http://localhost:8000"
echo "🌐 Open this URL in your browser"
echo ""
echo "Press CTRL+C to stop the server"
echo ""

# Start Python HTTP server
python3 -m http.server 8000

# Alternative if Python 3 not available:
# python -m SimpleHTTPServer 8000
