FROM node:20
WORKDIR /calculator
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npx", "nodemon", "--exec", "ts-node", "server.ts"]