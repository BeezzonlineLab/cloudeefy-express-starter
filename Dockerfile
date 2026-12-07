FROM node:22.23.5-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev
COPY --chown=node:node app.mjs server.mjs ./
USER node
EXPOSE 3000
CMD ["node", "server.mjs"]
