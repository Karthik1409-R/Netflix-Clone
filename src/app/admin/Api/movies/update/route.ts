import { NextResponse } from "next/server";
import supabaseAdmin from "../../../../lib/supabaseAdmin";

export async function POST(req: Request) {
  try {
    const { table, id, ...movieData } = await req.json();

    if (!table || !id) {
      return NextResponse.json({ error: "Table name and ID are required" }, { status: 400 });
    }

    const { data, error } = await supabaseAdmin.from(table).update(movieData).eq("id", id);

    if (error) throw error;
    return NextResponse.json({ success: true, data });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}