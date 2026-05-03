import { redirect } from "next/navigation";

export default function Page({ params }: any) {
  const id = "t4cHy0n";
  redirect(`/admin/${id}/dashboard/forum`);
}
