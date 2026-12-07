import { NextRequest, NextResponse } from "next/server";
import "@/config/db";
import Collections from "@/models/Collection";

export const POST = async (req: NextRequest) => {
  try {
    const data = await req.json();

    const collection = await Collections.create(data);

    return NextResponse.json(collection, { status: 201 });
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

export const GET = async (req: NextRequest) => {
  try {
    const { searchParams } = new URL(req.url);

    const filter: Record<string, any> = {};

    searchParams.forEach((value, key) => {
      if (value) {
        filter[key] = value;
      }
    });

    const collections = await Collections.find(filter);

    return NextResponse.json(collections, { status: 200 });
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

    const collection = await Collections.findOneAndUpdate({ _id }, data);

    return NextResponse.json(collection, { status: 200 });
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

export const DELETE = async (req: NextRequest) => {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { message: "ID parameter is required" },
        { status: 400 },
      );
    }

    const collection = await Collections.findOneAndDelete({ _id: id });

    return NextResponse.json(
      { message: "Deleted successfully", collection },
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
