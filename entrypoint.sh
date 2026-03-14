#!/bin/sh
set -e

echo "Injecting environment variables..."

envsubst < /usr/share/nginx/html/env.js > /usr/share/nginx/html/env.js.tmp
mv /usr/share/nginx/html/env.js.tmp /usr/share/nginx/html/env.js

exec "$@"
