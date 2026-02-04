FROM mcr.microsoft.com/playwright:v1.57.0-jammy

WORKDIR /app

RUN apt-get update && apt-get install -y \
    libaio1 \
    libnsl2 \
 && rm -rf /var/lib/apt/lists/*

# ให้สิทธิ์ /app กับ pwuser (มีใน playwright image ส่วนใหญ่)
RUN mkdir -p /app && chown -R pwuser:pwuser /app

COPY --chown=pwuser:pwuser package*.json ./
RUN npm ci --no-audit --no-fund

COPY --chown=pwuser:pwuser . .

ENV CI=true
CMD ["sh", "-c", "tail -f /dev/null"]
