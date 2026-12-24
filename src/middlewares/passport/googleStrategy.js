import GoogleStrategy from "passport-google-oauth20";

import userService from "../../services/userService.js";

const googleStrategyOptions = {
  // .env에 키가 없어도 서버는 실행됩니다 (google 로그인만 동작하지 않음)
  clientID: process.env.GOOGLE_CLIENT_ID || "not-set",
  clientSecret: process.env.GOOGLE_CLIENT_SECRET || "not-set",
  callbackURL: "/auth/google/callback",
};

async function verify(accessToken, refreshToken, profile, done) {
  const user = await userService.oauthCreateOrUpdate(
    profile.provider,
    profile.id,
    profile.emails[0].value,
    profile.displayName,
  );
  done(null, user); // req.user = user;
}

const googleStrategy = new GoogleStrategy(googleStrategyOptions, verify);

export default googleStrategy;
