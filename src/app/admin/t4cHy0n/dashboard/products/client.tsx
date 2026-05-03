"use client";
import AddTwoIcon from "@/components/icons/add-two-icon";
import DashboardHeader from "@/components/layouts/dashboard-header";
import Button from "@/components/molecules/buttons";
import {
  Product,
  ProductProps,
  ProductService,
  ProductWithSeller,
} from "@/services/products";
import ProductList from "./contents/sections/product-list";
import React from "react";
import ProductPreview from "./contents/components/product-preview";
import { Action } from "@/components/molecules/table/action-menu";

const ProductClient = ({ item }: { item: ProductProps }) => {
  const [fetchdata, setFetchData] = React.useState<ProductProps>(item);
  const [selectedData, setSelectedData] = React.useState<ProductWithSeller>(
    ProductService.productMock,
  );
  const [referenced, setReferenced] = React.useState<ProductWithSeller>(
    ProductService.productMock,
  );
  const [openPreview, setOpenPreview] = React.useState<boolean>(false);
  const [openAction, setOpenAction] = React.useState<'edit' | 'delete' | undefined>();
  const [page, setPage] = React.useState(1);
  const [sortState, setSortState] = React.useState<{
    column: string;
    direction: "asc" | "desc";
  }>({ column: "", direction: "asc" });

  const actions: Action[] = [
    {
      label: 'view/edit details',
      onClick: () => setOpenAction('edit'),
    },
    {
      label: 'delete',
      onClick: () => setOpenAction('delete'),
    }
  ]

  const handleOpenEditor = (e: string) => {};

  const handleChangePage = async (e: number) => {
    setPage(e);
    console.log(fetchdata);

    console.log(fetchdata.meta.totalPages);
    await ProductService.getPaginated(e).then((item) => {
      setFetchData(item);
    });
  };

  const handleOpenPreview = (data: ProductWithSeller) => {
    setOpenPreview(true);
    setSelectedData(data);
    setReferenced(data);
  };

  const handleClosePreview = async () => {
    setOpenPreview(false);
  };
  return (
    <div className="w-full flex flex-col">
      <div className="flex flex-row items-center justify-center">
        <DashboardHeader title={"Products"} />
        <Button onClick={() => handleOpenEditor("add")}>
          <AddTwoIcon />
        </Button>
      </div>
      <ProductList
        onSort={(column) => {
          setSortState((prev) => ({
            column,
            direction:
              prev.column === column && prev.direction === "asc"
                ? "desc"
                : "asc",
          }));
        }}
        sortState={sortState}
        data={fetchdata.data}
        page={page}
        totalPages={fetchdata.meta.totalPages}
        onClick={handleOpenPreview}
        onPageChange={handleChangePage}
        actions={actions}
      />
      <ProductPreview
        data={selectedData}
        onClose={handleClosePreview}
        open={openPreview}
      />
    </div>
  );
};

export default ProductClient;
