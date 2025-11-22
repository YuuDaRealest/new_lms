#!/bin/bash
set -e

echo "=========================================="
echo "  Enterprise LMS - Environment Setup"
echo "=========================================="
echo ""

# Check if running as root
if [ "$EUID" -eq 0 ]; then 
   echo "⚠️  Please do not run as root. Script will use sudo when needed."
   exit 1
fi

echo "📦 Step 1: Updating package list..."
sudo apt update

echo ""
echo "☕ Step 2: Installing Java 17..."
if ! command -v java &> /dev/null; then
    sudo apt install -y openjdk-17-jdk
    echo "✅ Java installed successfully"
else
    echo "ℹ️  Java already installed: $(java -version 2>&1 | head -1)"
fi

echo ""
echo "🔨 Step 3: Installing Maven..."
if ! command -v mvn &> /dev/null; then
    sudo apt install -y maven
    echo "✅ Maven installed successfully"
else
    echo "ℹ️  Maven already installed: $(mvn -version | head -1)"
fi

echo ""
echo "🐳 Step 4: Installing Docker..."
if ! command -v docker &> /dev/null; then
    # Install Docker
    curl -fsSL https://get.docker.com -o get-docker.sh
    sudo sh get-docker.sh
    rm get-docker.sh
    
    # Add user to docker group
    sudo usermod -aG docker $USER
    echo "✅ Docker installed successfully"
    echo "⚠️  Please logout and login again for docker group to take effect"
    echo "   Or run: newgrp docker"
else
    echo "ℹ️  Docker already installed: $(docker --version)"
fi

echo ""
echo "🐘 Step 5: Installing PostgreSQL..."
if ! command -v psql &> /dev/null; then
    sudo apt install -y postgresql postgresql-contrib
    sudo systemctl start postgresql
    sudo systemctl enable postgresql
    echo "✅ PostgreSQL installed successfully"
else
    echo "ℹ️  PostgreSQL already installed: $(psql --version)"
fi

echo ""
echo "📊 Step 6: Creating PostgreSQL databases..."
sudo -u postgres psql << 'EOF' || echo "Databases may already exist"
CREATE DATABASE user_service_db;
CREATE DATABASE content_service_db;
CREATE DATABASE learning_path_service_db;
CREATE DATABASE assessment_service_db;
CREATE DATABASE enrollment_service_db;
CREATE DATABASE audit_log_db;
\q
EOF
echo "✅ Databases created"

echo ""
echo "=========================================="
echo "  ✅ Installation Complete!"
echo "=========================================="
echo ""
echo "📋 Installed components:"
echo "   Java: $(java -version 2>&1 | head -1)"
echo "   Maven: $(mvn -version | head -1)"
echo "   Docker: $(docker --version 2>&1 || echo 'Please logout/login')"
echo "   PostgreSQL: $(psql --version)"
echo "   Node.js: $(node --version)"
echo ""
echo "🚀 Next steps:"
echo "   1. If Docker was just installed, logout and login again"
echo "   2. cd services/user-service"
echo "   3. mvn spring-boot:run"
echo "   4. Test: curl http://localhost:8081/actuator/health"
echo ""

