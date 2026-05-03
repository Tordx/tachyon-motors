import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

interface Params {
  params: { id: string };
}

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const supabase = await createClient();
  const { id } = await params;

  const url = new URL(req.url);
  const isPublic = url.searchParams.get("public") === "true";

  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !data) {
    return NextResponse.json(
      { status: false, message: "Article not found" },
      { status: 404 }
    );
  }

  if (isPublic) {
    const { error: incrementError } = await supabase
      .from("articles")
      .update({ visit_count: data.visit_count + 1 })
      .eq("id", id);

    if (incrementError) console.error("Visit count increment error:", incrementError);
  }

  return NextResponse.json({ status: true, data }, { status: 200 });
}