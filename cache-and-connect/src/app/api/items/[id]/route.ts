import { NextResponse, NextRequest } from "next/server";
import mongoose from "mongoose";
import connectMongoDB from "../../../../../config/mongodb";
import Item from "../../../models/itemSchema";
import { auth } from "@/auth";

export const dynamic = "force-dynamic";
type RouteParams = {
 params: Promise<{ id: string }>;
};


export async function GET(_request: Request, { params }: RouteParams) {
 const { id } = await params;
 await connectMongoDB();
 const item = await Item.findOne({ _id: id });


 if (!item) {
   return NextResponse.json({ message: "Item not found" }, { status: 404 });
 }


 return NextResponse.json({ item }, { status: 200 });
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
 const { id } = await params;
 const { owner, title, description, url } = await request.json();


 await connectMongoDB();
 await Item.findByIdAndUpdate(id, { owner, title, description, url });


 return NextResponse.json({ message: "Item updated" }, { status: 200 });
}


/* export async function DELETE(_request: NextRequest, { params }: RouteParams) {
 const { id } = await params;


 if (!mongoose.Types.ObjectId.isValid(id)) {
   return NextResponse.json({ message: "Invalid ID format" }, { status: 400 });
 }


 await connectMongoDB();
 const deletedItem = await Item.findByIdAndDelete(id);


 if (!deletedItem) {
   return NextResponse.json({ message: "Item not found" }, { status: 404 });
 }


 return NextResponse.json({ message: "Item deleted" }, { status: 200 });
} */


  export async function DELETE(_request: NextRequest, { params }: RouteParams) {
    const { id } = await params;
    const session = await auth();

    if (!session || !session.user ) {
      return new Response("Unauthorized", { status: 401 });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ message: "Invalid ID format" }, { status: 400 });
    }


    await connectMongoDB();
    const item = await Item.findById(id);

    if (!item) {
    return NextResponse.json({ message: "Item not found" }, { status: 404 });
    }

    if (item.username !== session.user.name) {
      return new Response("Forbidden", { status: 403 });
    }


    await Item.findByIdAndDelete(id);

    return NextResponse.json({ message: "Item deleted" }, { status: 200 });
  }
