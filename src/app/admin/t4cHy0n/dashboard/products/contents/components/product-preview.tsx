import ProductDetails from "@/app/(main)/products/vehicles/[id]/section/product-details";
import ModalPreview from "@/components/container/modal-preview";
import CloseButton from "@/components/icons/close";
import HideIcon from "@/components/icons/hide-icon";
import { ProductWithSeller } from "@/services/products";

type Props = {
  data: ProductWithSeller;
  open: boolean;
  onClose(): void;
};

const ProductPreview = ({ data, open, onClose }: Props) => {
  if (!open) return null;

  return (
    <ModalPreview onClose={onClose}>
      <div className="relative w-full flex flex-col mx-10 max-h-[90vh] overflow-y-auto p-4 rounded-md shadow-md">
        <div className="bg-white p-4 text-white rounded-md">
          <div className="pb-4 flex w-full flex-row justify-between items-center">
            <h2 className="font-bold text-2xl capitalize text-black">{data.name} Preview</h2>
            <button
              onClick={onClose}
              className="active:scale-95 cursor-pointer"
            >
              <HideIcon />
            </button>
          </div>
          <ProductDetails
            product={data}
            onClick={() => {}}
            onShare={() => {}}
          />
        </div>
      </div>
    </ModalPreview>
  );
};

export default ProductPreview;
