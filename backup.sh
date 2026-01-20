#!/bin/bash
cd "$(dirname "$0")"
BACKUP_DIR="/opt/clouderalabs/backups/$(date +%Y%m%d_%H%M%S)"
mkdir -p "$BACKUP_DIR"

echo "Creating backup in $BACKUP_DIR..."

# Backup volumes
echo "Backing up volumes..."
for vol in $(docker volume ls -q | grep -E "^clouderalabs"); do
    echo "  Backing up: $vol"
    docker run --rm -v "$vol":/source:ro -v "$BACKUP_DIR":/backup alpine tar czf "/backup/${vol}.tar.gz" -C /source .
done

# Backup compose file
cp docker-compose.yml "$BACKUP_DIR/"

echo ""
echo "Backup complete: $BACKUP_DIR"
ls -la "$BACKUP_DIR"
