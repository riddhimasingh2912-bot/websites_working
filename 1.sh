#!/bin/bash

#===============================================================================
# Clouderalabs File Extraction Script
# Extracts website files from Docker image to /opt/clouderalabs
# Creates proper directory structure with mounted volumes
#===============================================================================

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m'

TARGET_DIR="/opt/clouderalabs"
BACKUP_DIR="${TARGET_DIR}/backup_$(date +%Y%m%d_%H%M%S)"

echo -e "${CYAN}======================================================================${NC}"
echo -e "${CYAN}       CLOUDERALABS FILE EXTRACTION SCRIPT${NC}"
echo -e "${CYAN}======================================================================${NC}"
echo ""

#-------------------------------------------------------------------------------
# Step 1: Create Backup of Current Setup
#-------------------------------------------------------------------------------
echo -e "${YELLOW}[1/7] Creating backup of current setup...${NC}"
mkdir -p "$BACKUP_DIR"
cp -r ${TARGET_DIR}/docker-compose.yml "$BACKUP_DIR/" 2>/dev/null || true
cp -r ${TARGET_DIR}/docker-compose.yml.bak "$BACKUP_DIR/" 2>/dev/null || true
cp -r ${TARGET_DIR}/config "$BACKUP_DIR/" 2>/dev/null || true
cp -r ${TARGET_DIR}/*.sh "$BACKUP_DIR/" 2>/dev/null || true
echo -e "${GREEN}   Backup created at: $BACKUP_DIR${NC}"
echo ""

#-------------------------------------------------------------------------------
# Step 2: Create New Directory Structure
#-------------------------------------------------------------------------------
echo -e "${YELLOW}[2/7] Creating directory structure...${NC}"

# Create directories
mkdir -p ${TARGET_DIR}/website/htdocs
mkdir -p ${TARGET_DIR}/website/conf
mkdir -p ${TARGET_DIR}/website/logs
mkdir -p ${TARGET_DIR}/cloudflared
mkdir -p ${TARGET_DIR}/data
mkdir -p ${TARGET_DIR}/logs

echo -e "${GREEN}   Directory structure created:${NC}"
echo "   ${TARGET_DIR}/"
echo "   ├── website/"
echo "   │   ├── htdocs/      # Website HTML, CSS, JS, images"
echo "   │   ├── conf/        # Apache configuration"
echo "   │   └── logs/        # Apache logs"
echo "   ├── cloudflared/     # Tunnel configuration"
echo "   ├── data/            # Persistent data"
echo "   └── logs/            # General logs"
echo ""

#-------------------------------------------------------------------------------
# Step 3: Extract Website Files from Running Container
#-------------------------------------------------------------------------------
echo -e "${YELLOW}[3/7] Extracting website files from container...${NC}"

# Check if container is running
if docker ps --format '{{.Names}}' | grep -q "clouderalabs_website"; then
    echo "   Extracting htdocs (HTML, CSS, JS, images)..."
    docker cp clouderalabs_website:/usr/local/apache2/htdocs/. ${TARGET_DIR}/website/htdocs/
    
    echo "   Extracting Apache configuration..."
    docker cp clouderalabs_website:/usr/local/apache2/conf/. ${TARGET_DIR}/website/conf/
    
    echo -e "${GREEN}   Files extracted successfully!${NC}"
else
    echo -e "${RED}   Container not running! Extracting from image...${NC}"
    
    # Create temporary container to extract files
    echo "   Creating temporary container..."
    docker create --name temp_clouderalabs_extract clouderalabs-clouderalabs-websites
    
    echo "   Extracting htdocs..."
    docker cp temp_clouderalabs_extract:/usr/local/apache2/htdocs/. ${TARGET_DIR}/website/htdocs/
    
    echo "   Extracting Apache configuration..."
    docker cp temp_clouderalabs_extract:/usr/local/apache2/conf/. ${TARGET_DIR}/website/conf/
    
    echo "   Removing temporary container..."
    docker rm temp_clouderalabs_extract
    
    echo -e "${GREEN}   Files extracted from image!${NC}"
fi
echo ""

#-------------------------------------------------------------------------------
# Step 4: Show Extracted Files
#-------------------------------------------------------------------------------
echo -e "${YELLOW}[4/7] Extracted files summary:${NC}"
echo ""
echo "   === Website Files (htdocs) ==="
ls -la ${TARGET_DIR}/website/htdocs/ | head -20
echo ""
echo "   === Apache Config Files ==="
ls -la ${TARGET_DIR}/website/conf/
echo ""

#-------------------------------------------------------------------------------
# Step 5: Create .env file
#-------------------------------------------------------------------------------
echo -e "${YELLOW}[5/7] Creating .env file...${NC}"

cat > ${TARGET_DIR}/.env << 'EOF'
# Clouderalabs Environment Configuration
# Generated on: $(date)

# Timezone
TZ=Asia/Kolkata

# Cloudflare Tunnel Token
TUNNEL_TOKEN=eyJhIjoiNTIwZDk1YmVkZTdkOTE1YWViZTg5MTk2MGY0MTMzNjYiLCJ0IjoiZGUxZDg5NjYtZGE1OC00OTE1LTgyOWItMDJjZjYxYWEyYTE4IiwicyI6IllqWTFPREpsWXpFdE16UmtOUzAwWW1FeUxXRTVNekV0TURJeU9UWm1PV0U0T0dKbCJ9

# Apache Settings
HTTPD_PORT=8092
EOF

# Fix the date in .env
sed -i "s/\$(date)/$(date)/" ${TARGET_DIR}/.env

echo -e "${GREEN}   .env file created${NC}"
echo ""

#-------------------------------------------------------------------------------
# Step 6: Create New Docker Compose with Volume Mounts
#-------------------------------------------------------------------------------
echo -e "${YELLOW}[6/7] Creating new docker-compose.yml with volume mounts...${NC}"

cat > ${TARGET_DIR}/docker-compose.yml << 'EOF'
# ============================================
# Docker Compose file for: clouderalabs
# Working Directory: /opt/clouderalabs
# Updated with local file mounts
# ============================================

services:

  website:
    image: httpd:2.4
    container_name: clouderalabs_website
    restart: unless-stopped
    environment:
      - TZ=${TZ:-Asia/Kolkata}
    ports:
      - "8092:8092"
    volumes:
      # Mount website files from local directory
      - ./website/htdocs:/usr/local/apache2/htdocs:ro
      # Mount Apache configuration
      - ./website/conf/httpd.conf:/usr/local/apache2/conf/httpd.conf:ro
      # Mount logs directory (read-write)
      - ./website/logs:/usr/local/apache2/logs
    networks:
      clouderalabs-network:
        aliases:
          - clouderalabs-websites
          - website
    healthcheck:
      test: ["CMD-SHELL", "wget -qO- http://localhost:8092 || exit 1"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 10s

  cloudflared:
    image: cloudflare/cloudflared:latest
    container_name: clouderalabs-cloudflared
    restart: unless-stopped
    command: tunnel run
    environment:
      - TUNNEL_TOKEN=${TUNNEL_TOKEN}
    networks:
      - clouderalabs-network
    depends_on:
      website:
        condition: service_healthy

networks:
  clouderalabs-network:
    driver: bridge
EOF

echo -e "${GREEN}   docker-compose.yml created with volume mounts${NC}"
echo ""

#-------------------------------------------------------------------------------
# Step 7: Create Management Scripts
#-------------------------------------------------------------------------------
echo -e "${YELLOW}[7/7] Creating management scripts...${NC}"

# Start script
cat > ${TARGET_DIR}/start.sh << 'EOF'
#!/bin/bash
cd /opt/clouderalabs
docker compose up -d
echo "Services started!"
docker compose ps
EOF

# Stop script
cat > ${TARGET_DIR}/stop.sh << 'EOF'
#!/bin/bash
cd /opt/clouderalabs
docker compose down
echo "Services stopped!"
EOF

# Restart script
cat > ${TARGET_DIR}/restart.sh << 'EOF'
#!/bin/bash
cd /opt/clouderalabs
docker compose restart
echo "Services restarted!"
docker compose ps
EOF

# Status script
cat > ${TARGET_DIR}/status.sh << 'EOF'
#!/bin/bash
cd /opt/clouderalabs
echo "=== Container Status ==="
docker compose ps
echo ""
echo "=== Container Logs (last 20 lines) ==="
docker compose logs --tail=20
EOF

# Logs script
cat > ${TARGET_DIR}/logs.sh << 'EOF'
#!/bin/bash
cd /opt/clouderalabs
docker compose logs -f
EOF

# Update website script
cat > ${TARGET_DIR}/update-website.sh << 'EOF'
#!/bin/bash
# Use this script after modifying files in /opt/clouderalabs/website/htdocs/
cd /opt/clouderalabs
echo "Restarting website container to apply changes..."
docker compose restart website
echo "Done! Changes should now be live."
EOF

# Make scripts executable
chmod +x ${TARGET_DIR}/*.sh

echo -e "${GREEN}   Management scripts created${NC}"
echo ""

#-------------------------------------------------------------------------------
# Summary
#-------------------------------------------------------------------------------
echo -e "${CYAN}======================================================================${NC}"
echo -e "${CYAN}       EXTRACTION COMPLETE!${NC}"
echo -e "${CYAN}======================================================================${NC}"
echo ""
echo -e "${GREEN}Files are now located at:${NC}"
echo ""
echo "   ${TARGET_DIR}/"
echo "   ├── .env                    # Environment variables (tunnel token)"
echo "   ├── docker-compose.yml      # Docker compose with volume mounts"
echo "   ├── website/"
echo "   │   ├── htdocs/             # Your website files (HTML, CSS, JS, images)"
echo "   │   ├── conf/               # Apache configuration files"
echo "   │   │   └── httpd.conf      # Main Apache config"
echo "   │   └── logs/               # Apache logs"
echo "   ├── cloudflared/            # Tunnel config (if needed)"
echo "   ├── start.sh                # Start services"
echo "   ├── stop.sh                 # Stop services"
echo "   ├── restart.sh              # Restart services"
echo "   ├── status.sh               # Check status"
echo "   ├── logs.sh                 # View logs"
echo "   └── update-website.sh       # Apply website changes"
echo ""
echo -e "${YELLOW}NEXT STEPS:${NC}"
echo ""
echo "   1. Stop current containers:"
echo "      cd ${TARGET_DIR} && docker compose down"
echo ""
echo "   2. Start with new configuration:"
echo "      cd ${TARGET_DIR} && docker compose up -d"
echo ""
echo "   3. Verify everything works:"
echo "      curl http://localhost:8092"
echo ""
echo -e "${YELLOW}TO EDIT WEBSITE FILES:${NC}"
echo "   - Edit files in: ${TARGET_DIR}/website/htdocs/"
echo "   - Changes take effect immediately (no restart needed for static files)"
echo ""
echo -e "${YELLOW}TO EDIT APACHE CONFIG:${NC}"
echo "   - Edit: ${TARGET_DIR}/website/conf/httpd.conf"
echo "   - Then run: ${TARGET_DIR}/restart.sh"
echo ""
echo -e "${CYAN}======================================================================${NC}"
