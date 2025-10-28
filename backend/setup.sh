#!/bin/bash

echo "🚀 Setting up Grocery Store Backend..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check if MySQL is installed
if ! command -v mysql &> /dev/null; then
    echo "❌ MySQL is not installed. Please install MySQL 8.0+ first."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install
echo ""

# Create required directories
echo "📁 Creating required directories..."
mkdir -p uploads/products logs
echo "✅ Created uploads/products and logs directories"
echo ""

# Copy .env.example to .env if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cp .env.example .env
    
    # Generate JWT secret
    JWT_SECRET=$(node -e "console.log(require('crypto').randomBytes(64).toString('hex'))")
    
    # Update .env with generated JWT secret (macOS compatible)
    if [[ "$OSTYPE" == "darwin"* ]]; then
        sed -i '' "s/your_jwt_secret_key_here_change_this_in_production/$JWT_SECRET/" .env
    else
        sed -i "s/your_jwt_secret_key_here_change_this_in_production/$JWT_SECRET/" .env
    fi
    
    echo "✅ Created .env file with generated JWT secret"
    echo ""
    echo "⚠️  IMPORTANT: Update the following in .env:"
    echo "   - Database credentials (DB_USER, DB_PASSWORD)"
    echo "   - Email configuration (EMAIL_USER, EMAIL_PASSWORD)"
    echo ""
else
    echo "ℹ️  .env file already exists. Skipping..."
    echo ""
fi

# Database setup
echo "🗄️  Database Setup"
echo "-------------------"
echo "Please run the following commands to set up your database:"
echo ""
echo "mysql -u root -p"
echo "CREATE DATABASE grocery_store;"
echo "exit;"
echo ""
echo "mysql -u root -p grocery_store < ../database/01_schema.sql"
echo "mysql -u root -p grocery_store < ../database/02_sample_data.sql"
echo "mysql -u root -p grocery_store < ../database/03_addresses.sql"
echo ""
echo "-------------------"
echo ""

echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update .env with your configuration"
echo "2. Run database migrations (see above)"
echo "3. Start the server with: npm run dev"
echo ""
echo "For full documentation, see README.md"
