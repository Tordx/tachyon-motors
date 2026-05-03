import DashboardContainer from "@/components/container/dashboard";
import DashboardWrapper from "@/components/container/wrapper";
import ProductClient from "./client";
import { ProductService } from "@/services/products";
export const dynamic = "force-dynamic";

async function Page() {
  const res = await ProductService.getPaginated(1);
  return (
    <DashboardContainer>
      <DashboardWrapper>
        <ProductClient item={res} />
      </DashboardWrapper>
    </DashboardContainer>
  );
}

export default Page;
