FROM node:26-alpine
WORKDIR /app
CMD ["sh", "-c", "npm install && npm run db_migrate"]
