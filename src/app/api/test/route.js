// app/api/test/route.js
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    mongo: process.env.MONGODB_URI ? "FOUND" : "NOT FOUND",
  });
}
