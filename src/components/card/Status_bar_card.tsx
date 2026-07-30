import { Box, Tag } from "lucide-react";
import { DeletAllBtn } from "../ui/common/Buttons";

export const Status_Bar = ({
  OnClick,
  quantity,
  total,
}: {
  OnClick: () => void;
  quantity: number;
  total: string;
}) => {
  return (
    <div className="bg-secondary/10 flex flex-col gap-6 p-4 rounded-lg">
      <div className="flex flex-col gap-3">
        {/* Nombre Total D'article */}
        <div className="flex w-full justify-between items-center text-sm font-medium">
          <span className="flex gap-3 items-center">
            <Box className="size-7" />
            <h2>Nombre d'article</h2>
          </span>
          <h2 className="font-bold">{quantity}</h2>
        </div>
        {/* Prix Total */}
        <div className="flex w-full justify-between items-center text-sm font-medium">
          <span className="flex gap-3 items-center">
            <Tag className="size-7" />
            <h2>Total</h2>
          </span>
          <h2 className="price text-secondary">{total} FCFA</h2>
        </div>
      </div>
      <DeletAllBtn onClick={OnClick} />
    </div>
  );
};
