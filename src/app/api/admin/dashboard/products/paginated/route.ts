import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export async function GET(req: Request) {
  const supabase = await createClient();
  const { searchParams } = new URL(req.url);

  // Pagination params
  const page = Number(searchParams.get("page") || 1);
  const limit = 10; // items per page

  // Step 1: Get total rows
  const { count: totalCount, error: countError } = await supabase
    .from("products")
    .select("id", { count: "exact", head: true });

  if (countError) {
    return NextResponse.json({ status: false, message: countError.message }, { status: 500 });
  }

  const totalPages = Math.ceil((totalCount ?? 0) / limit);
  const safePage = Math.min(Math.max(page, 1), totalPages || 1);

  const from = (safePage - 1) * limit;
  const to = from + limit - 1;

  // Step 2: Fetch paginated products with seller info
  const { data, error } = await supabase
    .from("products")
    .select(
      `
        *,
        seller:sellers!products_seller_id_fkey (name)
      `,
      { count: "exact" }
    )
    .range(from, to)
    .order("created_at", { ascending: false })
    .order("id", { ascending: false });

  if (error) {
    console.error(error);
    return NextResponse.json({ status: false, message: error.message }, { status: 500 });
  }

  // Step 3: Format data
  const formattedData = (data ?? []).map((product: any) => ({
    ...product,
    seller_name: product.seller?.name || null,
  }));

  // Step 4: Return response
  return NextResponse.json({
    status: true,
    data: formattedData,
    meta: {
      total: totalCount,
      totalPages,
      page: safePage,
    },
  }, { status: 200 });
}