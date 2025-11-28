# NestJS 앱 빌드/실행용 Node 이미지
FROM node:22-alpine

# 작업 디렉토리
WORKDIR /usr/src/app

# 패키지 정보만 먼저 복사
COPY package*.json ./

# 프로덕션 의존성 설치
RUN npm install --omit=dev

# 나머지 소스 전체 복사
COPY . .

# Prisma Client 생성
RUN npx prisma generate

# NestJS 빌드
RUN npm run build

# 컨테이너가 사용할 포트
EXPOSE 3000

# 앱 실행
CMD ["node", "dist/main.js"]
