import DashboardContainer from "@/components/container/dashboard";
import DashboardWrapper from "@/components/container/wrapper";
import DashboardHeader from "@/components/layouts/dashboard-header";

type Props = {};

function Page({}: Props) {
  return (
    <DashboardContainer>
      <DashboardWrapper>
        <DashboardHeader title={'about'}/>
        
      </DashboardWrapper>
    </DashboardContainer>
  );
}

export default Page;
