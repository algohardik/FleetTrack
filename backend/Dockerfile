FROM node:24-alpine

# Install OpenSSL which is required by Prisma
RUN apk add --no-cache openssl

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy the application and generate the Prisma client
COPY . .
RUN npm run build

EXPOSE 4000

# Start command: we also run pending migrations automatically before starting
CMD ["sh", "-c", "npx prisma migrate deploy && npm start"]
