"use client";
import Button from "@/components/molecules/buttons";
import { useRouter } from "next/navigation";

export default function notFound() {
  const router = useRouter();
  return (
    <div className="text-white w-full h-screen flex flex-col justify-center items-center gap-2">
      <h1>Where are you going?</h1>
      <span className="font-montserrat text-md">
        There is nothing in this page, want to go back?
      </span>
      <div className="w-50 font-montserrat text-white">
        <Button onClick={() => router.back()}>Go Back</Button>
      </div>
    </div>
  );
}
