
FROM nginx:latest

RUN apt update && apt install -y openssl && rm -rf /var/lib/apt/lists/*

RUN rm -f /etc/nginx/conf.d/default.conf

COPY nginx.conf /etc/nginx/nginx.conf

RUN mkdir -p /etc/nginx/certs

RUN openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
    -keyout /etc/nginx/certs/localhost.key \
    -out /etc/nginx/certs/localhost.crt \
    -subj "/C=MA/ST=State/L=City/O=42/OU=ft_transcendence/CN=localhost"

EXPOSE 80 443

CMD ["nginx", "-g", "daemon off;"]
