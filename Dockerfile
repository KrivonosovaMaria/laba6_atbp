FROM node:20-bookworm-slim AS base

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

FROM base AS test
ENV CI=true
CMD ["npm", "run", "test:all"]

FROM node:20-bookworm-slim AS production
WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY . .

ENV NODE_ENV=production
EXPOSE 3000

CMD ["npm", "start"]
