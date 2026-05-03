"use client";

import { useAdminAuth } from "@/context/admin-auth-context";
import AdminNavigator from "../routing/admin-navigator";
import { ADMIN_NAVIGATION_LINKS } from "@/constants";
import Button from "../molecules/buttons";
type Props = {
  onLogOut(): void;
};
const AdminSideNavigator = ({ onLogOut }: Props) => {
  const { admin, isAuthenticated, signOut } = useAdminAuth();

  if (!isAuthenticated) return null;
  return (
    <div className="group flex flex-col w-18 transition-all duration-300 hover:w-65 h-screen bg-[#171717]">
      <AdminNavigator item={ADMIN_NAVIGATION_LINKS[admin!.role]} />
      <div className="p-4 opacity-0 translate-x-0 transition-all duration-50 group-hover:opacity-100 group-hover:duration-750">
        <Button onClick={signOut}>Log Out</Button>
      </div>
    </div>
  );
};

export default AdminSideNavigator;
