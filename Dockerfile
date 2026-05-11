FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
COPY backend/package*.json ./backend/
RUN npm install

COPY . .

EXPOSE 3001

CMD ["npm", "start"]