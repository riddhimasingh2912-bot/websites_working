#!/bin/bash
cd /opt/clouderalabs
docker compose up -d
echo "Services started!"
docker compose ps
