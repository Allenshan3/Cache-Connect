import { NextResponse, NextRequest } from "next/server";
import mongoose from "mongoose";
import connectMongoDB from "../../../../../config/mongodb";
import Item from "../../../models/itemSchema";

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
