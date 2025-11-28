import 'dotenv/config';
import { defineConfig, env } from 'prisma/config';

export default defineConfig({
  // schema 파일 경로
  schema: 'prisma/schema.prisma',

  // 마이그레이션이 저장될 폴더
  migrations: {
    path: 'prisma/migrations',
  },

  // ✅ 여기서 DATABASE_URL 을 사용해서 DB 연결
  datasource: {
    url: env('DATABASE_URL'),
  },
});

