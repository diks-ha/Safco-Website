import { NextRequest, NextResponse } from "next/server";
import "@/config/db";
import passwordHash from "password-hash";
import Admins from "@/models/Admins";
import chalk from "chalk";

export const POST = async (req: NextRequest): Promise<NextResponse> => {
  try {
    const data = await req.json();

    const exist = await Admins.findOne({ email: data.email });

    if (!exist) {
      const hashedPassword = passwordHash.generate(data.password, {
        saltLength: 12,
      });

      data.password = hashedPassword;

      const adminData = new Admins(data);
      const admin = await adminData.save();

      return NextResponse.json(
        {
          message: "Admin created successfully",
          admin,
        },
        { status: 200 },
      );
    }

    return NextResponse.json(
      {
        message: "Admin already Exist!",
      },
      { status: 406 },
    );

  } catch (error: unknown) {
    return NextResponse.json(
      {
        message: "Something went wrong",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
};

// export const GET = async (req: NextRequest) => {
//   try {
//     const admin = await Admin.find();

//     return NextResponse.json(admin, { status: 200 });
//   } catch (error) {
//     console.log(chalk.bgRed.bold(error));
//     return NextResponse.json(error, { status: 500 });
//   }
// };
