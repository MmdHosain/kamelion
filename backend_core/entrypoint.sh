#!/bin/sh
set -e

mkdir -p /app/media
chown -R appuser:appuser /app/media

exec setpriv --reuid="$(id -u appuser)" --regid="$(id -g appuser)" --clear-groups -- "$@"
