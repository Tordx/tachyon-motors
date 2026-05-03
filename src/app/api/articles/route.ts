import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export async function GET() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("articles")
    .select(`
      *,
      created_by:user_admin!articles_created_by_fkey (full_name),
      updated_by:user_admin!articles_updated_by_fkey (full_name)
    `);

  if (error) {
    console.error(error);
    return NextResponse.json(
      { status: false, message: error.message },
      { status: 500 }
    );
  }

  const formattedData = data.map((article: any) => ({
    ...article,
    created_by: article.created_by?.full_name || null,
    updated_by: article.created_by?.full_name || null,
  }));

  return NextResponse.json({ status: true, data: formattedData }, { status: 200 });
}