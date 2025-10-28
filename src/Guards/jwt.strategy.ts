import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy,"jwt") {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), // Берём токен из заголовка Authorization
      ignoreExpiration: false,
      secretOrKey: process.env.ACCESS_TOKEN_SECRET as string, 
    });
  }

  async validate(payload: any) {
    //console.log('Payload received in JWT Strategy:', payload);

    return { user_id: payload.user_id, role: payload.role };
  }
}
