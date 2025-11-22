#!/bin/bash
set -e

echo "=== Installing Enterprise LMS Dependencies ==="

# Check if running as root
if [ "$EUID" -eq 0 ]; then 
   echo "Please do not run as root. Script will use sudo when needed."
   exit 1
fi

# Update package list
echo "Updating package list..."
sudo apt update

# Install Java 17
echo "Installing Java 17..."
if ! command -v java &> /dev/null; then
    sudo apt install -y openjdk-17-jdk
else
    echo "Java already installed: $(java -version 2>&1 | head -1)"
fi

# Install Maven
echo "Installing Maven..."
if ! command -v mvn &> /dev/null; then
    sudo apt install -y maven
else
    echo "Maven already installed: $(mvn -version | head -1)"
fi

# Install PostgreSQL
echo "Installing PostgreSQL..."
if ! command -v psql &> /dev/null; then
    sudo apt install -y postgresql postgresql-contrib
    sudo systemctl start postgresql
    sudo systemctl enable postgresql
else
    echo "PostgreSQL already installed: $(psql --version)"
fi

# Create databases
echo "Creating databases..."
sudo -u postgres psql << EOF || echo "Databases may already exist"
CREATE DATABASE user_service_db;
CREATE DATABASE content_service_db;
CREATE DATABASE learning_path_service_db;
CREATE DATABASE assessment_service_db;
CREATE DATABASE enrollment_service_db;
CREATE DATABASE audit_log_db;
\q
EOF

# Install Node.js
echo "Installing Node.js..."
if ! command -v node &> /dev/null; then
    curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
    sudo apt install -y nodejs
else
    echo "Node.js already installed: $(node --version)"
fi

echo ""
echo "=== Installation Complete ==="
echo "Java: $(java -version 2>&1 | head -1)"
echo "Maven: $(mvn -version | head -1)"
echo "Node.js: $(node --version)"
echo "npm: $(npm --version)"
echo "PostgreSQL: $(psql --version)"
echo ""
echo "Next steps:"
echo "1. cd services/user-service"
echo "2. mvn spring-boot:run"
echo "3. Test: curl http://localhost:8081/actuator/health"

