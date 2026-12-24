import { Strategy as NaverStrategy } from "passport-naver";

import userService from "../../services/userService.js";

const naverStrategyOptions = {
  // .env에 키가 없어도 서버는 실행됩니다 (naver 로그인만 동작하지 않음)
  clientID: process.env.NAVER_CLIENT_ID || "not-set",
  clientSecret: process.env.NAVER_CLIENT_SECRET || "not-set",
  callbackURL: "/auth/naver/callback",
};

async function verify(accessToken, refreshToken, profile, done) {
  const user = await userService.oauthCreateOrUpdate(
    profile.provider,
    profile.id,
    profile._json.email,
    profile._json.nickname,
  );
  done(null, user); // req.user = user;
}

const naverStrategy = new NaverStrategy(naverStrategyOptions, verify);

export default naverStrategy;
