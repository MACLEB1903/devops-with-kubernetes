FROM node:18-slim AS builder
WORKDIR /usr/src/app

COPY package*.json ./
RUN npm ci

COPY . .

FROM node:18-slim
WORKDIR /usr/src/app

RUN useradd -m appuser

COPY --from=builder --chown=appuser:appuser /usr/src/app /usr/src/app/

USER appuser

CMD ["node", "/usr/src/app/index.js"]