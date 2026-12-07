import { NextRequest, NextResponse } from "next/server";
import "@/config/db";
import Blogs from "@/models/Blog";
import chalk from "chalk";

export const POST = async (req: NextRequest) => {
  try {
    const data = await req.json();

    const blog = await Blogs.create(data);

    return NextResponse.json(blog, { status: 200 });
  } catch (error) {
    console.log(chalk.bgRed(error));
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

    const blogs = await Blogs.find(filter);

    if (!blogs || blogs.length === 0) {
      return NextResponse.json(
        {
          message: "No blogs found",
          data: [],
        },
        { status: 404 },
      );
    }

    return NextResponse.json(blogs, { status: 200 });
  } catch (error) {
    console.log(chalk.bgRed(error));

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

    const blog = await Blogs.findOneAndUpdate({ _id }, data);

    return NextResponse.json(blog, { status: 200 });
  } catch (error) {
    console.log(chalk.bgRed(error));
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

    const blog = await Blogs.findOneAndDelete({ _id: id });

    return NextResponse.json(
      { message: "Deleted successfully", blog },
      { status: 200 },
    );
  } catch (error) {
    console.log(chalk.bgRed(error));
    return NextResponse.json(
      {
        message: "Something went wrong",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
};
