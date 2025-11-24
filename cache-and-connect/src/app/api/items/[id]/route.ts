import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import connectMongoDB from "../../../../../config/mongodb";
import Item from "../../../models/itemSchema";
// import { auth } from "@/auth";
import { auth } from "../../../../../auth";
import { getToken } from "next-auth/jwt";

export const dynamic = "force-dynamic";

interface RouteParams {
  params: { id: string };
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  const { owner, title, date, description, x, y } = await request.json();

  await connectMongoDB();
  await Item.findByIdAndUpdate(id, { owner, title, date, description, x, y });

  return NextResponse.json({ message: "Item updated" }, { status: 200 });
}

export async function DELETE(request: NextRequest, context: { params: any }) {
  const { params } = context;
  const { id } = await params;
  console.log("DELETE /api/items/[id] - incoming id:", id, "(type:", typeof id, ")");
  console.log("request.url:", request.url);

  // Debug statement
  try {
    console.log("request.cookies:", request.headers.get("cookie"));
  } catch (e) {
    console.log("could not read request headers cookie:", e);
  }

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json({ message: "Invalid ID format" }, { status: 400 });
  }

  let session = await auth();
  
  if (!session || !session.user) {
    try {
      const secret = process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET;
      const token = await getToken({ req: request, secret });

      if (token) {
        session = { user: { name: token.name || token.email, email: token.email } } as any;
      }
    } catch (e) {
      console.log("getToken error:", e);
    }
  }

  if (!session || !session.user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  await connectMongoDB();

  const item = await Item.findById(id);
  if (!item) {
    return NextResponse.json({ message: "Item not found" }, { status: 404 });
  }

  await Item.findByIdAndDelete(id);
  return NextResponse.json({ message: "Item deleted" }, { status: 200 });
}


// type RouteParams = {
//   params: Promise<{ id: string }>;
// };

// export async function GET(_request: Request, { params }: RouteParams) {
//  const { id } = await params;
//  await connectMongoDB();
//  const item = await Item.findOne({ _id: id });


//  if (!item) {
//    return NextResponse.json({ message: "Item not found" }, { status: 404 });
//  }


//  return NextResponse.json({ item }, { status: 200 });
// }

// export async function PUT(request: NextRequest, { params }: RouteParams) {
//  const { id } = await params;
//  const { owner, title, description, url } = await request.json();


//  await connectMongoDB();
//  await Item.findByIdAndUpdate(id, { owner, title, description, url });


//  return NextResponse.json({ message: "Item updated" }, { status: 200 });
// }