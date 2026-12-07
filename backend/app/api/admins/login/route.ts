import "@/config/db";
import Admins from "@/models/Admins";
import { NextRequest, NextResponse } from "next/server";
import passwordHash from "password-hash";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export const POST = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();

    const { email, password } = await req.json();

    const admin = await Admins.findOne({ email });

    if (admin) {
      const passwordMatch = passwordHash.verify(password, admin.password);

      if (passwordMatch) {
        admin.token = jwt.sign(
          {
            id: admin._id,
            email: admin.email,
            role: admin.role,
          },
          process.env.JWT_SECRET_KEY as string,
          {
            expiresIn: "1d",
          },
        );

        const data = await admin.save();

        cookieStore.set("token", data.token, { secure: true });
        cookieStore.set("access", JSON.stringify(data.access), {
          secure: true,
        });

        return NextResponse.json(data,{ status: 200 });
      } else {
        return NextResponse.json(
          { message: "Invalid password" },
          { status: 401 },
        );
      }
    } else {
      return NextResponse.json(
        { message: "Invalid credential" },
        { status: 401 },
      );
    }
  } catch (error) {
    return NextResponse.json(error);
  }
};
