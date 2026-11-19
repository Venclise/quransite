import { connectDB } from "@/lib/db";
import { Blog } from "@/models/Blogs";
import { NextResponse } from "next/server";

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await connectDB();
    const { slug } = await params;

    if (!slug) {
      return NextResponse.json({ message: "Slug is required" }, { status: 400 });
    }

    const blog = await Blog.findOneAndDelete({ slug });
    if (!blog) {
      return NextResponse.json({ message: "Blog not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Blog deleted", blog }, { status: 200 });
  } catch (e) {
    console.error("DELETE /api/blogs/[slug] error:", e);
    return NextResponse.json(
      { message: "Failed to delete the blog" },
      { status: 500 }
    );
  }
}

export async function GET(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await connectDB();
    const { slug } = await params;

    const blog = await Blog.findOne({ slug });
    if (!blog) {
      return NextResponse.json({ message: "Blog not found" }, { status: 404 });
    }

    return NextResponse.json(blog, { status: 200 });
  } catch (e) {
    console.error("GET /api/blogs/[slug] error:", e);
    return NextResponse.json(
      { message: "Failed to fetch the blog" },
      { status: 500 }
    );
  }
}