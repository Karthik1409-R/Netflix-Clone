import { NextResponse } from "next/server";
import supabaseAdmin from "../../../../lib/supabaseAdmin";

// POST /admin/api/users/add
export async function POST(req: Request) {
  try {
    const { email, password, name, role } = await req.json();

    // 1. Validate input
    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json({ error: "Valid email is required" }, { status: 400 });
    }
    if (!password || password.length < 8) {
      return NextResponse.json({ error: "Password must be at least 8 characters" }, { status: 400 });
    }

    // 2. Check for duplicate email
    const { data: existing } = await supabaseAdmin.auth.admin.listUsers();
    if (existing?.users?.some((u) => u.email === email)) {
      return NextResponse.json({ error: "Email already exists" }, { status: 400 });
    }

    // 3. Build metadata
    const metadata: Record<string, any> = {};
    if (name) metadata.name = name;
    if (role) metadata.role = role;

    // 4. Create user in Supabase Auth
    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      user_metadata: metadata,
      email_confirm: true,
    });

    if (error) {
      console.error("Supabase createUser error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ user: data.user }, { status: 201 });
  } catch (err: any) {
    console.error("Server error in add user:", err.message);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
