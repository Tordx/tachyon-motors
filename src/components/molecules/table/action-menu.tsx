"use client";

import React, { useState } from "react";
import MoreIcon from "@/components/icons/more-icon";

export type Action = {
  label: string;
  onClick: () => void;
};

type Props = {
  actions: Action[];
};

const ActionsMenu = ({ actions }: Props) => {
  const [open, setOpen] = useState(false);

  return (
    <td className="relative w-10 p-0 self-end">
      <button
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        className="w-full flex justify-center items-center py-2 cursor-pointer"
      >
        <MoreIcon />
      </button>

      {open && (
        <div className="absolute left-0 mt-1 w-full bg-white border rounded shadow z-10 ">
          {actions.map((action, i) => (
            <button
              key={i}
              onClick={(e) => {
                e.stopPropagation();
                setOpen(false);
                action.onClick();
              }}
              className="block w-full text-left px-3 py-2 text-sm hover:bg-gray-100  cursor-pointer"
            >
              {action.label}
            </button>
          ))}
        </div>
      )}
    </td>
  );
};

export default ActionsMenu;