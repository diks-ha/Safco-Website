import "@/config/db";
import Queries from "@/models/Query";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (req: NextRequest) => {
  try {
    const data = await req.json();

    const queries = await Queries.create(data);

    return NextResponse.json(
      { message: "Query submitted successfully!", queries },
      { status: 201 },
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      {
        message: "Something went wrong",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
};

export const GET = async () => {
  try {
    const queries = await Queries.find();

    return NextResponse.json(queries);
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      {
        message: "Something went wrong",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
};

export const PATCH = async (req: NextRequest) => {
  try {
    const { _id, ...data } = await req.json();

    const queries = await Queries.findOneAndUpdate({ _id }, data, {
      returnDocument: "after",
    });

    return NextResponse.json(
      { message: "Query updated successfully!", queries },
      { status: 200 },
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      {
        message: "Something went wrong",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
};
