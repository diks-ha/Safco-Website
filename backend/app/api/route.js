
import { NextResponse } from "next/server";
import passwordHash from "password-hash";

export const GET = async (req) => {
  try {
    const { searchParams } = new URL(req.url);
    const passwordText = searchParams.get("password");

    if(!passwordText){
         return NextResponse.json({ message: "Server is running " });
    }

    const password = passwordHash.generate(passwordText, {
      saltLength: 12,
    });

    return NextResponse.json({ password: password });
  } catch (error) {
    return NextResponse.json(error, { status: 500 });
  }
};
