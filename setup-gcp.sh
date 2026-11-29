#!/bin/bash
set -e

echo "==============================================="
echo "   Sri Venkateswara Traders - GCP Auto Setup   "
echo "==============================================="

# Update and install Docker
echo "[1/3] Installing Docker and dependencies..."
sudo apt-get update -y
sudo apt-get install -y ca-certificates curl gnupg lsb-release

sudo mkdir -p /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor --yes -o /etc/apt/keyrings/docker.gpg

echo \
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu \
  $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

sudo apt-get update -y
sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin

# Enable and start Docker
sudo systemctl enable docker
sudo systemctl start docker

# Add current user to docker group
sudo usermod -aG docker $USER || true

echo "[2/3] Building and starting services with Docker Compose..."
sudo docker compose up -d --build

echo "[3/3] Checking running services..."
sudo docker compose ps

echo "======================================================="
echo " Backend & Database are now LIVE on this GCP VM!      "
echo " You can test the API at: http://$(curl -s ifconfig.me)/api/products "
echo "======================================================="
