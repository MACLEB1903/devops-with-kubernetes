FROM node:20-alpine AS builder
WORKDIR /usr/src/app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build


FROM nginx:alpine
WORKDIR /usr/src/app

RUN adduser -D appuser

COPY --from=builder --chown=appuser:appuser /usr/src/app/out /usr/share/nginx/html

COPY nginx.conf /etc/nginx/templates/default.conf.template


RUN chown -R appuser:appuser /var/cache/nginx \
    && touch /var/run/nginx.pid \
    && chown appuser:appuser /var/run/nginx.pid \
    && chown -R appuser:appuser /etc/nginx/conf.d

USER appuser

CMD ["nginx", "-g", "daemon off;"]