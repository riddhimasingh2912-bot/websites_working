#!/bin/bash
# Use this script after modifying files in /opt/clouderalabs/website/htdocs/
cd /opt/clouderalabs
echo "Restarting website container to apply changes..."
docker compose restart website
echo "Done! Changes should now be live."
