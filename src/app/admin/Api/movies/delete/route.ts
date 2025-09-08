import { NextResponse } from "next/server";
import supabaseAdmin from "../../../../lib/supabaseAdmin";

export async function POST(req: Request) {
  try {
    const { table, id } = await req.json();

    if (!table || !id) {
      return NextResponse.json({ error: "Table name and ID are required" }, { status: 400 });
    }

    const { error } = await supabaseAdmin.from(table).delete().eq("id", id);

    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
