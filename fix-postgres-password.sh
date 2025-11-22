#!/bin/bash

# Script để sửa password PostgreSQL

echo "🔧 Fixing PostgreSQL password..."

# Đọc password từ .env hoặc hỏi user
if [ -f "backend/.env" ]; then
    CURRENT_PASSWORD=$(grep "^DB_PASSWORD=" backend/.env | cut -d'=' -f2)
    echo "Current password in .env: $CURRENT_PASSWORD"
else
    CURRENT_PASSWORD="postgres"
fi

echo ""
echo "Chọn một trong các cách:"
echo "1. Đặt password PostgreSQL thành 'postgres' (khuyến nghị)"
echo "2. Nhập password PostgreSQL hiện tại để cập nhật .env"
echo "3. Tạo database lms_db nếu chưa có"
read -p "Chọn (1/2/3): " choice

case $choice in
    1)
        echo "Đang đặt password PostgreSQL thành 'postgres'..."
        sudo -u postgres psql << EOF
ALTER USER postgres PASSWORD 'postgres';
\q
EOF
        echo "✅ Password đã được đặt thành 'postgres'"
        ;;
    2)
        read -sp "Nhập password PostgreSQL hiện tại: " ACTUAL_PASSWORD
        echo ""
        if [ -f "backend/.env" ]; then
            sed -i "s/^DB_PASSWORD=.*/DB_PASSWORD=$ACTUAL_PASSWORD/" backend/.env
            echo "✅ Đã cập nhật .env với password mới"
        else
            echo "❌ File .env không tồn tại"
        fi
        ;;
    3)
        echo "Đang tạo database lms_db..."
        sudo -u postgres psql << EOF
CREATE DATABASE lms_db;
\q
EOF
        echo "✅ Database lms_db đã được tạo"
        ;;
    *)
        echo "❌ Lựa chọn không hợp lệ"
        exit 1
        ;;
esac

echo ""
echo "🔄 Bây giờ restart backend:"
echo "   cd backend"
echo "   pkill -f 'nest start'"
echo "   npm run start:dev"

