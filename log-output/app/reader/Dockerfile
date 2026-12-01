FROM node:18-alpine AS builder
WORKDIR /usr/src/app

COPY package*.json ./
RUN npm ci

COPY . .


FROM node:18-alpine
WORKDIR /usr/src/app

RUN adduser -D appuser

COPY --from=builder --chown=appuser:appuser /usr/src/app .

USER appuser

CMD ["node", "/usr/src/app/index.js"]