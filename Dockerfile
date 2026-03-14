# Stage 1: Build
FROM oven/bun:1 AS builder
WORKDIR /app

# Copy dependency definitions
COPY package.json bun.lock ./
RUN bun install

# Copy source code
COPY . .
RUN bun x vite build

# Stage 2: Serve
FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

# ADD THESE
COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

EXPOSE 80

# CHANGE THIS
ENTRYPOINT ["/entrypoint.sh"]
CMD ["nginx", "-g", "daemon off;"]
