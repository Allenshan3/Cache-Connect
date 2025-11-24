import connectMongoDB from "../../../../config/mongodb";
import Item from  "../../models/itemSchema";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export const dynamic = "force-dynamic";



export async function POST(request: NextRequest) {
 const {owner, title, date, description, x, y} = await request.json();
 await connectMongoDB();
 const created = await Item.create({owner, title, date, description, x, y});
 


   return NextResponse.json(
     { message: "Item added successfully", item: created },
     { status: 201 }
   );
}

export async function GET() {
   await connectMongoDB();
   const items = await Item.find();
   return new NextResponse(JSON.stringify(items), {
     status: 200,
     headers: {
       "content-type": "application/json",
     },
   });
}



