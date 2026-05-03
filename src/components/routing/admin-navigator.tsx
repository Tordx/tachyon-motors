import { NavigationProps } from "@/types";
import { redirect, usePathname, useRouter } from "next/navigation";
import React, { ComponentType } from "react";
import NavbarButton from "../molecules/nav-bar-button";

type Props = {
  item: (NavigationProps & { icon: ComponentType<any> })[];
};

const AdminNavigator = (props: Props) => {
  const path = usePathname().split("/").at(-1);
  const router = useRouter();
  const { item } = props;
  return (
    <nav className="flex flex-col gap-4 w-full h-screen items-start hover:items-start hover:pl-0 pt-10">
      {item?.map((nav) => {
        const Icon = nav.icon;

        return (
          <NavbarButton
            key={nav.name}
            onClick={() => router.push(nav.href)}
            name={nav.name}
            isCurrentPath={path === nav.href}
          >
            <Icon />
          </NavbarButton>
        );
      })}
    </nav>
  );
};

export default AdminNavigator;
