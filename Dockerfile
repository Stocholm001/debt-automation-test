# ใช้ image ที่มี browser + deps ครบอยู่แล้ว
FROM mcr.microsoft.com/playwright:v1.46.0-jammy

WORKDIR /app

# ติดตั้ง dependencies ก่อน (cache ได้ดี)
COPY package*.json ./
RUN npm ci --no-audit --no-fund

# copy source tests
COPY . .

# ปิดการเปิด report อัตโนมัติ
ENV CI=true

ENV TZ "Asia/Bangkok"

USER root

CMD ["tail", "-f", "/dev/null"]