-- 실습 #12에서 직접 만든 마이그레이션이 남아 있어도 충돌하지 않도록 IF NOT EXISTS를 씁니다.
-- 폴더 이름에 날짜를 넣지 않아 직접 만든 마이그레이션보다 나중에 실행됩니다.
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "provider" TEXT NOT NULL DEFAULT 'local';
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "providerId" TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS "User_providerId_key" ON "User"("providerId");
