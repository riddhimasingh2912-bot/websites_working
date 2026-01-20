#!/bin/bash
cd /opt/clouderalabs
echo "=== Container Status ==="
docker compose ps
echo ""
echo "=== Container Logs (last 20 lines) ==="
docker compose logs --tail=20
