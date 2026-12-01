# Site statique : le quiz (app/), la banque de questions (questions/*.json) et le cours (cours/*.md).
FROM nginx:1.27-alpine
COPY app/ /usr/share/nginx/html/app/
COPY questions/*.json /usr/share/nginx/html/questions/
COPY cours/*.md /usr/share/nginx/html/cours/
COPY cours/img/ /usr/share/nginx/html/cours/img/
RUN printf 'server {\n  listen 80;\n  root /usr/share/nginx/html;\n  location = / { return 302 /app/; }\n}\n' > /etc/nginx/conf.d/default.conf
EXPOSE 80
