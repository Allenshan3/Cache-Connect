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

  // let session = await (auth as any)(request);
  let session = await auth();
  console.log("session.user:", session?.user ? { name: session.user.name, email: session.user.email } : null);

  if (!session || !session.user) {
    try {
      const secret = process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET;
      const token = await getToken({ req: request, secret });
      // const secret = process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET_BACKUP;
      // const token = await getToken({ req: request as any, secret });
      // const token = await getToken({ req: request as any, secret: process.env.NEXTAUTH_SECRET });
      console.log("getToken result:", token);

      if (token) {
        // session = { user: { name: (token as any).name || (token as any).email, email: (token as any).email } } as any;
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

  // Debug
  try {
    console.log("item._id:", String(item._id), "item.username:", item.owner);
    console.log("session.user.name:", session.user?.name, "session.user.email:", session.user?.email);
  } catch (e) {
    console.log("error logging item/session:", e);
  }

  // if (item.username !== session.user.name) {
  //   return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  // }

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