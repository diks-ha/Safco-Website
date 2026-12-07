import { NextRequest, NextResponse } from "next/server";
import "@/config/db";
import Subcategories from "@/models/Subcategory";

export const GET = async (req: NextRequest) => {
  try {
    const { searchParams } = new URL(req.url);
    const filter: Record<string, any> = {};
    searchParams.forEach((value, key) => {
      if (value) filter[key] = value;
    });
    const subcategories = await Subcategories.find(filter);
    return NextResponse.json(subcategories, { status: 200 });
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

export const POST = async (req: NextRequest) => {
  try {
    const data = await req.json();
    const subcategory = await Subcategories.create(data);
    return NextResponse.json(subcategory, { status: 201 });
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
    const subcategory = await Subcategories.findOneAndDelete({ _id: id });
    return NextResponse.json(
      { message: "Deleted successfully", subcategory },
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