
FROM node:22-bookworm

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

EXPOSE 8888

CMD ["npx", "netlify", "dev"]
