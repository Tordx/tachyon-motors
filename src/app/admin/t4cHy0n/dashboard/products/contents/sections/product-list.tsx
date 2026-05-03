"use client";

import HideIcon from "@/components/icons/hide-icon";
import MoreIcon from "@/components/icons/more-icon";
import ActionsMenu, { Action } from "@/components/molecules/table/action-menu";
import PaginationFooter from "@/components/molecules/table/pagination-footer";
import TableHeader from "@/components/molecules/table/table-header";
import { ProductWithSeller } from "@/services/products";
import { dateFormat } from "@/utils/date-format";

type ProductListProp = {
  data: ProductWithSeller[];
  page: number;
  totalPages: number;
  onPageChange(page: number): void;
  onClick(data: ProductWithSeller): void;
  sortState: {
    column: string;
    direction: "asc" | "desc";
  };
  onSort: (column: string) => void;
  actions: Action[];
};

const ProductList = ({
  data,
  page,
  totalPages,
  onPageChange,
  onClick,
  sortState,
  onSort,
  actions,
}: ProductListProp) => {
  return (
    <div className="py-4">
      {/* TABLE */}
      <div className="border rounded-lg overflow-hidden">
        <table className="w-full">
          <colgroup>
            <col />
            <col />
            <col />
            <col />
            <col />
            <col className="w-10" />
          </colgroup>
          <TableHeader
            sortState={sortState}
            onSort={onSort}
            titles={[
              "vehicle",
              "make",
              "seller",
              "type",
              "updated at",
              "action",
            ]}
          />

          <tbody>
            {data.map((item, index) => {
              const date = dateFormat(item.created_at ?? item.created_at);

              return (
                <tr
                  key={item.id ?? index}
                  onClick={() => onClick(item)}
                  className="border-t hover:bg-gray-100 cursor-pointer"
                >
                  <td className="p-3 truncate" title={item.name}>
                    {item.name} ({item.year})
                  </td>
                  <td className="p-3 truncate " title={item.brand}>
                    {item.brand}
                  </td>
                  <td className="p-3 truncate " title={item.seller.name}>
                    {item.seller.name}
                  </td>
                  <td className="p-3 truncate " title={item.vehicle_type}>
                    {item.vehicle_type}
                  </td>
                  <td className="p-3 truncate text-right!" title={date}>
                    {date}
                  </td>
                    <ActionsMenu actions={actions} />
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <PaginationFooter
        page={page}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />
    </div>
  );
};

export default ProductList;
