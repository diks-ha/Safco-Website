import { jwtVerify } from "jose";

export interface TokenPayload {
  id: string;
  email: string;
  role?: string;
}

export async function verifyToken(token: string): Promise<TokenPayload | null> {
  try {
    if (token) {
      const secret = new TextEncoder().encode(process.env.JWT_SECRET_KEY);
      const { payload } = await jwtVerify<TokenPayload>(token, secret);

      return payload;
    }
     return null;
  } catch (error) {
    console.log(error);
    return null;
  }
}
