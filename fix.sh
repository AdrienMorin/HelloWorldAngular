#!/bin/bash

echo "🔧 Fixing Angular project structure..."

# Stop Docker
echo "⏹️  Stopping Docker containers..."
docker compose down

# Remove problematic directories
echo "🗑️  Removing problematic files/directories..."
rm -rf tsconfig.app.json
rm -rf tsconfig.spec.json
rm -rf node_modules
rm -rf .angular
rm -rf dist

# Create tsconfig.app.json
echo "📝 Creating tsconfig.app.json..."
cat > tsconfig.app.json << 'EOF'
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "outDir": "./out-tsc/app",
    "types": []
  },
  "files": [
    "src/main.ts"
  ],
  "include": [
    "src/**/*.d.ts"
  ]
}
EOF

# Create tsconfig.spec.json
echo "📝 Creating tsconfig.spec.json..."
cat > tsconfig.spec.json << 'EOF'
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "outDir": "./out-tsc/spec",
    "types": [
      "jasmine"
    ]
  },
  "include": [
    "src/**/*.spec.ts",
    "src/**/*.d.ts"
  ]
}
EOF

# Create .browserslistrc if missing
if [ ! -f ".browserslistrc" ]; then
    echo "📝 Creating .browserslistrc..."
    cat > .browserslistrc << 'EOF'
last 2 Chrome versions
last 1 Firefox version
last 2 Edge major versions
last 2 Safari major versions
last 2 iOS major versions
Firefox ESR
EOF
fi

# Create public directory if missing
if [ ! -d "public" ]; then
    echo "📁 Creating public directory..."
    mkdir -p public
    touch public/.gitkeep
fi

# Verify files
echo ""
echo "✅ Verification:"
echo "---"
for file in "tsconfig.json" "tsconfig.app.json" "tsconfig.spec.json" "angular.json"; do
    if [ -f "$file" ]; then
        echo "✅ $file is a file"
    elif [ -d "$file" ]; then
        echo "❌ $file is a directory (ERROR!)"
    else
        echo "⚠️  $file does not exist"
    fi
done

echo ""
echo "📦 Installing dependencies locally..."
npm install

echo ""
echo "🧪 Testing local build..."
npm run build

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Local build successful!"
    echo ""
    echo "🐳 Building Docker image..."
    docker compose build --no-cache library-frontend-dev

    echo ""
    echo "🚀 Starting Docker container..."
    docker compose up library-frontend-dev
else
    echo ""
    echo "❌ Local build failed. Please check errors above."
    exit 1
fi
