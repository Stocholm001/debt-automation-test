# ใช้ image ที่มี browser + deps ครบอยู่แล้ว
FROM mcr.microsoft.com/playwright:v1.46.0-jammy

WORKDIR /app

# ติดตั้ง dependencies ก่อน (cache ได้ดี)
COPY package*.json ./
RUN npm ci

# copy source tests
COPY . .

# ปิดการเปิด report อัตโนมัติ
ENV CI=true

CMD ["tail", "-f", "/dev/null"]