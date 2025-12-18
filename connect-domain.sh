#!/bin/bash

# Script to connect passionbots.co.in to Cloudflare Pages
# Run this AFTER adding the domain to your Cloudflare account

echo "🌐 Connecting passionbots.co.in to Cloudflare Pages..."
echo ""

# Step 1: Get the account ID
ACCOUNT_ID="1e68c8783130a13e82b2bcc76fa109f1"
PROJECT_NAME="passionbots-internship"
DOMAIN="passionbots.co.in"

echo "📋 Project: $PROJECT_NAME"
echo "🌍 Domain: $DOMAIN"
echo "🆔 Account: $ACCOUNT_ID"
echo ""

# Step 2: Add custom domain to Pages project
echo "➕ Adding custom domain to Pages project..."
curl -X POST "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/pages/projects/$PROJECT_NAME/domains" \
  -H "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  -H "Content-Type: application/json" \
  --data "{\"name\":\"$DOMAIN\"}" \
  | jq '.'

echo ""
echo "✅ Domain connection initiated!"
echo ""
echo "📝 Next steps:"
echo "1. Wait 2-5 minutes for SSL certificate to be provisioned"
echo "2. Add DNS records in Cloudflare dashboard:"
echo "   - Type: CNAME"
echo "   - Name: @ (or passionbots.co.in)"
echo "   - Target: passionbots-internship.pages.dev"
echo "   - Proxy: Yes (Orange cloud)"
echo ""
echo "   - Type: CNAME"
echo "   - Name: www"
echo "   - Target: passionbots-internship.pages.dev"
echo "   - Proxy: Yes (Orange cloud)"
echo ""
echo "3. Your site will be live at https://passionbots.co.in"
