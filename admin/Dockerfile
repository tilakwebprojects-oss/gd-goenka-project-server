FROM nginx:1.23.1-alpine
EXPOSE 80
COPY ./build /usr/share/nginx/html
COPY ./docker/nginx/conf.d/default.conf /etc/nginx/conf.d/default.conf
