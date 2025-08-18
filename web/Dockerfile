FROM node:20.11.0-alpine as build
WORKDIR /usr/app
COPY . /usr/app
RUN npm i
RUN npm run build
CMD ["npm", "start"]