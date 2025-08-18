FROM node:18-alpine as build

RUN apk add --no-cache tzdata \
    && npm install pm2 -g

ENV TZ=Asia/Kolkata

WORKDIR /usr/app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5519

CMD ["pm2-runtime", "start", "./src/app.js"]