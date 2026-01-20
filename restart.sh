#!/bin/bash
cd /opt/clouderalabs
docker compose restart
echo "Services restarted!"
docker compose ps
