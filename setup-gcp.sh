#!/bin/bash
set -e

echo "==============================================="
echo "   Sri Venkateswara Traders - GCP Auto Setup   "
echo "==============================================="

# Install Docker using official universal installer
echo "[1/3] Installing Docker and dependencies..."
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
rm -f get-docker.sh

# Enable and start Docker service
sudo systemctl enable docker
sudo systemctl start docker

# Add current user to docker group
sudo usermod -aG docker $USER || true

echo "[2/3] Building and starting services with Docker Compose..."
# Docker compose plugin is installed automatically by get.docker.com
sudo docker compose up -d --build

echo "[3/3] Checking running services..."
sudo docker compose ps

PUBLIC_IP=$(curl -s -m 5 https://ifconfig.me || curl -s -m 5 https://api.ipify.org || echo "YOUR_VM_EXTERNAL_IP")

echo "======================================================="
echo " Backend & Database are now LIVE on this GCP VM!      "
echo " You can test the API at: http://${PUBLIC_IP}/api/products "
echo "======================================================="
