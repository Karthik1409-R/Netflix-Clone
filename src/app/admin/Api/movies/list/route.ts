import { NextResponse } from "next/server";
import supabaseAdmin from "../../../../lib/supabaseAdmin";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const table = searchParams.get("table");

    if (!table) {
      return NextResponse.json({ error: "Table name is required" }, { status: 400 });
    }

    const { data, error } = await supabaseAdmin.from(table).select("*").order("title");

    if (error) throw error;
    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
