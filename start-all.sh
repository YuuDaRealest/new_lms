#!/bin/bash

# Script để chạy toàn bộ project (Backend + Frontend)
# Tác giả: Enterprise LMS Team

# Don't exit on error - continue with other services
set +e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Project root
PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_ROOT"

# PID file
PID_FILE="/tmp/lms-all-services.pid"

# Function to print colored messages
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

# Function to check if command exists
check_command() {
    if ! command -v $1 &> /dev/null; then
        print_error "$1 is not installed. Please install it first."
        exit 1
    fi
}

# Function to check if port is in use
check_port() {
    if lsof -Pi :$1 -sTCP:LISTEN -t >/dev/null 2>&1 ; then
        print_warning "Port $1 is already in use"
        return 1
    fi
    return 0
}

# Function to wait for service to be ready
wait_for_service() {
    local url=$1
    local service_name=$2
    local max_attempts=30
    local attempt=0

    print_info "Waiting for $service_name to be ready..."
    while [ $attempt -lt $max_attempts ]; do
        if curl -s -f "$url" > /dev/null 2>&1; then
            print_success "$service_name is ready!"
            return 0
        fi
        attempt=$((attempt + 1))
        sleep 2
    done
    print_error "$service_name failed to start after $max_attempts attempts"
    return 1
}

# Function to start Java service in background
start_java_service() {
    local service_name=$1
    local service_dir=$2
    local log_file=$3
    local pid_var=$4

    print_info "Starting $service_name..."
    cd "$PROJECT_ROOT/$service_dir" || {
        print_error "Cannot change to directory: $service_dir"
        return 1
    }
    
    # Build the service (continue even if build fails partially)
    print_info "Building $service_name..."
    if mvn clean package -DskipTests -q >> "$log_file" 2>&1; then
        print_success "$service_name built successfully"
    else
        print_warning "$service_name build had warnings/errors (check $log_file)"
        # Continue anyway - might still be able to run
    fi
    
    # Start the service
    print_info "Starting $service_name..."
    mvn spring-boot:run >> "$log_file" 2>&1 &
    local pid=$!
    eval "$pid_var=$pid"
    
    if kill -0 "$pid" 2>/dev/null; then
        print_success "$service_name started (PID: $pid)"
        echo "$pid" >> "$PID_FILE"
    else
        print_error "$service_name failed to start (check $log_file)"
        eval "$pid_var="
        return 1
    fi
    
    cd "$PROJECT_ROOT" || true
    return 0
}

# Cleanup function
cleanup() {
    print_info "Stopping all services..."
    if [ -f "$PID_FILE" ]; then
        while read pid; do
            if kill -0 "$pid" 2>/dev/null; then
                kill "$pid" 2>/dev/null || true
            fi
        done < "$PID_FILE"
        rm -f "$PID_FILE"
    fi
    print_success "All services stopped"
}

# Trap Ctrl+C
trap cleanup EXIT INT TERM

# Main execution
echo "=========================================="
echo "  🚀 Starting Enterprise LMS System"
echo "=========================================="
echo ""

# Check prerequisites
print_info "Checking prerequisites..."
check_command java
check_command mvn
check_command node
check_command npm

# Check if Docker is needed (optional)
if command -v docker &> /dev/null; then
    print_info "Docker is available (optional for infrastructure)"
else
    print_warning "Docker is not installed (optional)"
fi

# Clean up old PID file
rm -f "$PID_FILE"

# Check ports
print_info "Checking ports..."
PORTS=(3000 3001 8080 8081 8082 8083 8085)
for port in "${PORTS[@]}"; do
    check_port $port || print_warning "Port $port may be in use"
done

echo ""
print_info "Starting infrastructure services (if using Docker)..."
echo "  Run: docker compose up -d postgres-user kafka redis minio"
echo "  Or skip if using H2 database"
echo ""

# Start Java Microservices
echo "=========================================="
echo "  📦 Starting Java Microservices"
echo "=========================================="
echo ""

# 1. User Service (Port 8081)
if check_port 8081; then
    start_java_service "User Service" "services/user-service" "/tmp/user-service.log" "USER_SERVICE_PID" || print_warning "User Service failed to start"
    sleep 5
else
    print_warning "Skipping User Service (port 8081 in use)"
fi

# 2. Content Service (Port 8082)
if check_port 8082; then
    start_java_service "Content Service" "services/content-service" "/tmp/content-service.log" "CONTENT_SERVICE_PID" || print_warning "Content Service failed to start (may have compilation errors)"
    sleep 5
else
    print_warning "Skipping Content Service (port 8082 in use)"
fi

# 3. Learning Path Service (Port 8083)
if check_port 8083; then
    start_java_service "Learning Path Service" "services/learning-path-service" "/tmp/learning-path-service.log" "LEARNING_PATH_SERVICE_PID" || print_warning "Learning Path Service failed to start"
    sleep 5
else
    print_warning "Skipping Learning Path Service (port 8083 in use)"
fi

# 4. Enrollment Service (Port 8085)
if check_port 8085; then
    start_java_service "Enrollment Service" "services/enrollment-service" "/tmp/enrollment-service.log" "ENROLLMENT_SERVICE_PID" || print_warning "Enrollment Service failed to start"
    sleep 5
else
    print_warning "Skipping Enrollment Service (port 8085 in use)"
fi

# 5. Survey Service
SURVEY_PORT=$(grep -r "server.port" services/survey-service/src/main/resources/application.yml 2>/dev/null | head -1 | awk '{print $2}' || echo "8086")
if check_port $SURVEY_PORT; then
    start_java_service "Survey Service" "services/survey-service" "/tmp/survey-service.log" "SURVEY_SERVICE_PID" || print_warning "Survey Service failed to start"
    sleep 5
else
    print_warning "Skipping Survey Service (port $SURVEY_PORT in use)"
fi

# 6. API Gateway (Port 8080)
if check_port 8080; then
    start_java_service "API Gateway" "services/api-gateway" "/tmp/api-gateway.log" "API_GATEWAY_PID" || print_warning "API Gateway failed to start"
    sleep 5
else
    print_warning "Skipping API Gateway (port 8080 in use)"
fi

# Start NestJS Backend
echo ""
echo "=========================================="
echo "  🟢 Starting NestJS Backend"
echo "=========================================="
echo ""

if check_port 3000; then
    print_info "Starting NestJS Backend (Port 3000)..."
    cd "$PROJECT_ROOT/backend" || {
        print_error "Cannot change to backend directory"
    }
    
    # Check if node_modules exists
    if [ ! -d "node_modules" ]; then
        print_info "Installing backend dependencies..."
        npm install || print_warning "npm install had issues"
    fi
    
    npm run start:dev > /tmp/nestjs-backend.log 2>&1 &
    NESTJS_PID=$!
    
    if kill -0 "$NESTJS_PID" 2>/dev/null; then
        echo "$NESTJS_PID" >> "$PID_FILE"
        print_success "NestJS Backend started (PID: $NESTJS_PID)"
    else
        print_error "NestJS Backend failed to start (check /tmp/nestjs-backend.log)"
    fi
    sleep 5
    cd "$PROJECT_ROOT" || true
else
    print_warning "Skipping NestJS Backend (port 3000 in use)"
fi

# Start Next.js Frontend
echo ""
echo "=========================================="
echo "  ⚛️  Starting Next.js Frontend"
echo "=========================================="
echo ""

if check_port 3001; then
    print_info "Starting Next.js Frontend (Port 3001)..."
    cd "$PROJECT_ROOT/frontend" || {
        print_error "Cannot change to frontend directory"
    }
    
    # Check if node_modules exists
    if [ ! -d "node_modules" ]; then
        print_info "Installing frontend dependencies..."
        npm install || print_warning "npm install had issues"
    fi
    
    npm run dev > /tmp/nextjs-frontend.log 2>&1 &
    NEXTJS_PID=$!
    
    if kill -0 "$NEXTJS_PID" 2>/dev/null; then
        echo "$NEXTJS_PID" >> "$PID_FILE"
        print_success "Next.js Frontend started (PID: $NEXTJS_PID)"
    else
        print_error "Next.js Frontend failed to start (check /tmp/nextjs-frontend.log)"
    fi
    sleep 5
    cd "$PROJECT_ROOT" || true
else
    print_warning "Skipping Next.js Frontend (port 3001 in use)"
fi

# Summary
echo ""
echo "=========================================="
echo "  ✅ All Services Started!"
echo "=========================================="
echo ""
echo "📋 Service URLs:"
echo "   Java Microservices:"
echo "   - User Service:        http://localhost:8081"
echo "   - Content Service:    http://localhost:8082"
echo "   - Learning Path:       http://localhost:8083"
echo "   - Enrollment Service: http://localhost:8085"
echo "   - API Gateway:        http://localhost:8080"
echo ""
echo "   NestJS Backend:       http://localhost:3000/api"
echo "   Next.js Frontend:     http://localhost:3001"
echo ""
echo "🧪 Test Services:"
echo "   curl http://localhost:8081/actuator/health"
echo "   curl http://localhost:3000/api"
echo "   curl http://localhost:3001"
echo ""
echo "📝 View Logs:"
echo "   tail -f /tmp/user-service.log"
echo "   tail -f /tmp/content-service.log"
echo "   tail -f /tmp/nestjs-backend.log"
echo "   tail -f /tmp/nextjs-frontend.log"
echo ""
echo "🛑 To stop all services:"
echo "   Press Ctrl+C or run: kill \$(cat $PID_FILE)"
echo ""
echo "💡 Tip: Services are running in background."
echo "   Check logs if any service fails to start."
echo ""

# Wait for user interrupt
print_info "Press Ctrl+C to stop all services..."
wait

