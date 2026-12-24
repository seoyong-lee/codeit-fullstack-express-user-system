import { Strategy as KakaoStrategy } from "passport-kakao";

import userService from "../../services/userService.js";

const kakaoStrategyOptions = {
  // .env에 키가 없어도 서버는 실행됩니다 (kakao 로그인만 동작하지 않음)
  clientID: process.env.KAKAO_CLIENT_ID || "not-set",
  clientSecret: process.env.KAKAO_CLIENT_SECRET || "not-set",
  callbackURL: "/auth/kakao/callback",
};

async function verify(accessToken, refreshToken, profile, done) {
  const user = await userService.oauthCreateOrUpdate(
    profile.provider,
    profile.id.toString(),
    profile._json.kakao_account.email, // 이메일은 여기서 가져옵니다
    profile.displayName || profile._json.properties.nickname, // 닉네임은 여기서 가져옵니다
    // profile.emails[0].value,
    // profile.displayName
  );
  done(null, user); // req.user = user;
}

const kakaoStrategy = new KakaoStrategy(kakaoStrategyOptions, verify);

export default kakaoStrategy;
