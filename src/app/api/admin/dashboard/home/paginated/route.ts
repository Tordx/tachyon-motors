import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export async function GET(req: Request) {
  const supabase = await createClient();
  const { searchParams } = new URL(req.url);

  const page = Number(searchParams.get("page") || 1);

  // Step 1: Get total rows
  const { count: totalCount, error: countError } = await supabase
    .from("articles")
    .select("id", { count: "exact", head: true });

  if (countError) {
    return NextResponse.json({ status: false, message: countError.message }, { status: 500 });
  }

  const totalPages = Math.ceil((totalCount ?? 0) / 10);
  const safePage = Math.min(Math.max(page, 1), totalPages || 1);

  const from = (safePage - 1) * 10;
  const to = from + 10 - 1;
  console.log(from, to, page)
  // Step 2: fetch the page safely
const { data, error, count } = await supabase
  .from("articles")
  .select(
    `
    *,
    created_by:user_admin!articles_created_by_fkey (full_name),
    updated_by:user_admin!articles_updated_by_fkey (full_name)
    `,
    { count: "exact" }
  )
  .range(from, to)
  .order("created_at", { ascending: false })
  .order("id", { ascending: false });
  if (error) {
    return NextResponse.json({ status: false, message: error.message }, { status: 500 });
  }

  const formattedData = (data ?? []).map((article: any) => ({
    ...article,
    created_by: article.created_by?.full_name || null,
    updated_by: article.updated_by?.full_name || null,
  }));

  return NextResponse.json({
    status: true,
    data: formattedData,
    meta: { total: totalCount, totalPages, page: safePage },
  });
}