#!/bin/bash

echo "Stopping Enterprise LMS Services..."

if [ -f /tmp/lms-services.pid ]; then
    PIDS=$(cat /tmp/lms-services.pid)
    echo "Stopping processes: $PIDS"
    kill $PIDS 2>/dev/null
    rm /tmp/lms-services.pid
    echo "✅ Services stopped"
else
    echo "No running services found"
    # Try to find and kill by port
    echo "Trying to stop by port..."
    lsof -ti:8081 | xargs kill -9 2>/dev/null
    lsof -ti:8080 | xargs kill -9 2>/dev/null
    echo "✅ Ports cleared"
fi

