import { NextResponse } from "next/server";
import supabaseAdmin from "../../../../lib/supabaseAdmin";

export async function POST(req: Request) {
  try {
    const { table, ...movieData } = await req.json();

    if (!table) {
      return NextResponse.json({ error: "Table name is required" }, { status: 400 });
    }

    const { data, error } = await supabaseAdmin.from(table).insert([movieData]);

    if (error) throw error;
    return NextResponse.json({ success: true, data });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
