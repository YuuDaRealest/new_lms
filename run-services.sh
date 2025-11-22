#!/bin/bash

echo "=========================================="
echo "  Starting Enterprise LMS Services"
echo "=========================================="
echo ""

# Check if Java is installed
if ! command -v java &> /dev/null; then
    echo "❌ Java is not installed. Please run ./setup-env.sh first"
    exit 1
fi

# Check if Maven is installed
if ! command -v mvn &> /dev/null; then
    echo "❌ Maven is not installed. Please run ./setup-env.sh first"
    exit 1
fi

# Function to check if port is in use
check_port() {
    if lsof -Pi :$1 -sTCP:LISTEN -t >/dev/null 2>&1 ; then
        echo "⚠️  Port $1 is already in use"
        return 1
    fi
    return 0
}

# Check ports
echo "Checking ports..."
check_port 8081 || exit 1
check_port 8080 || exit 1

# Start User Service
echo ""
echo "🚀 Starting User Service on port 8081..."
cd services/user-service
mvn clean package -DskipTests -q
mvn spring-boot:run > /tmp/user-service.log 2>&1 &
USER_SERVICE_PID=$!
cd ../..
echo "✅ User Service started (PID: $USER_SERVICE_PID)"
echo "   Logs: tail -f /tmp/user-service.log"

# Wait for User Service to start
echo "⏳ Waiting for User Service to start..."
sleep 10

# Check if User Service is running
if ! kill -0 $USER_SERVICE_PID 2>/dev/null; then
    echo "❌ User Service failed to start. Check logs: /tmp/user-service.log"
    exit 1
fi

# Start API Gateway
echo ""
echo "🚀 Starting API Gateway on port 8080..."
cd services/api-gateway
mvn clean package -DskipTests -q
mvn spring-boot:run > /tmp/api-gateway.log 2>&1 &
GATEWAY_PID=$!
cd ../..
echo "✅ API Gateway started (PID: $GATEWAY_PID)"
echo "   Logs: tail -f /tmp/api-gateway.log"

# Wait for API Gateway to start
echo "⏳ Waiting for API Gateway to start..."
sleep 10

echo ""
echo "=========================================="
echo "  ✅ Services Started Successfully!"
echo "=========================================="
echo ""
echo "📋 Service Information:"
echo "   User Service:  http://localhost:8081 (PID: $USER_SERVICE_PID)"
echo "   API Gateway:   http://localhost:8080 (PID: $GATEWAY_PID)"
echo ""
echo "🧪 Test Services:"
echo "   curl http://localhost:8081/actuator/health"
echo "   curl http://localhost:8080/actuator/health"
echo ""
echo "📝 View Logs:"
echo "   tail -f /tmp/user-service.log"
echo "   tail -f /tmp/api-gateway.log"
echo ""
echo "🛑 To stop services:"
echo "   kill $USER_SERVICE_PID $GATEWAY_PID"
echo ""

# Save PIDs to file for easy stopping
echo "$USER_SERVICE_PID $GATEWAY_PID" > /tmp/lms-services.pid
echo "PIDs saved to /tmp/lms-services.pid"

