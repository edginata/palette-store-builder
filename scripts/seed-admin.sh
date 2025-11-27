#!/bin/bash

# Load environment variables from .env.local
if [ -f .env.local ]; then
  export $(cat .env.local | grep -v '#' | xargs)
fi

# Check if required env vars are set
if [ -z "$VITE_SUPABASE_URL" ] || [ -z "$SUPABASE_SERVICE_ROLE_KEY" ]; then
  echo "❌ Error: Missing environment variables"
  echo "Required:"
  echo "  - VITE_SUPABASE_URL"
  echo "  - SUPABASE_SERVICE_ROLE_KEY"
  echo ""
  echo "Add these to your .env.local file"
  exit 1
fi

echo "🚀 Seeding admin user..."
npx ts-node scripts/seed-admin.ts
