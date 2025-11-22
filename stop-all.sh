#!/bin/bash

# Script để dừng tất cả services
# Tác giả: Enterprise LMS Team

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

PID_FILE="/tmp/lms-all-services.pid"

print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

echo "=========================================="
echo "  🛑 Stopping Enterprise LMS System"
echo "=========================================="
echo ""

# Stop services from PID file
if [ -f "$PID_FILE" ]; then
    print_info "Stopping services from PID file..."
    stopped=0
    while read pid; do
        if kill -0 "$pid" 2>/dev/null; then
            kill "$pid" 2>/dev/null && stopped=$((stopped + 1)) || true
            print_success "Stopped process $pid"
        fi
    done < "$PID_FILE"
    rm -f "$PID_FILE"
    print_success "Stopped $stopped service(s)"
else
    print_warning "PID file not found"
fi

# Stop Java Spring Boot services
print_info "Stopping Java Spring Boot services..."
JAVA_PIDS=$(pgrep -f "spring-boot:run" || true)
if [ ! -z "$JAVA_PIDS" ]; then
    echo "$JAVA_PIDS" | xargs kill 2>/dev/null || true
    print_success "Stopped Java services"
else
    print_info "No Java services running"
fi

# Stop Maven processes
print_info "Stopping Maven processes..."
MAVEN_PIDS=$(pgrep -f "mvn" || true)
if [ ! -z "$MAVEN_PIDS" ]; then
    echo "$MAVEN_PIDS" | xargs kill 2>/dev/null || true
    print_success "Stopped Maven processes"
fi

# Stop Node.js processes (NestJS and Next.js)
print_info "Stopping Node.js services..."
NODE_PIDS=$(pgrep -f "node.*nest\|node.*next" || true)
if [ ! -z "$NODE_PIDS" ]; then
    echo "$NODE_PIDS" | xargs kill 2>/dev/null || true
    print_success "Stopped Node.js services"
else
    print_info "No Node.js services running"
fi

# Stop by port (fallback)
PORTS=(3000 3001 8080 8081 8082 8083 8085 8086)
for port in "${PORTS[@]}"; do
    PID=$(lsof -ti:$port 2>/dev/null || true)
    if [ ! -z "$PID" ]; then
        kill "$PID" 2>/dev/null && print_success "Stopped service on port $port" || true
    fi
done

echo ""
print_success "All services stopped!"
echo ""

# Optional: Stop Docker containers
read -p "Do you want to stop Docker containers? (y/N): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    print_info "Stopping Docker containers..."
    docker compose down 2>/dev/null && print_success "Docker containers stopped" || print_warning "No Docker containers running"
fi

echo ""
print_info "Done!"

