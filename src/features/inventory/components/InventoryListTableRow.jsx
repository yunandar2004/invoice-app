import { destroyProduct } from "@/services/products";
import { ArrowRight, ChevronRight, Pencil, Trash2 } from "lucide-react";
import Link from "next/link";
import React from "react";
import { toast } from "sonner";

const InventoryListTableRow = ({ product }) => {
  const handleDelBtn = async () => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      const res = await destroyProduct(product.id);
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.message);
      }
      toast.success("Product deleted successfully!");
    } catch (err) {
      toast.error(err.message);
      console.error(err);
    }
  };
  return (
    <tr className="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700 border-gray-200">
      <th
        scope="row"
        className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
      >
        {product.id}
      </th>
      <td className="px-6 py-4">{product.product_name}</td>

      <td className="px-6 py-4">{product.price}</td>

      <td className="px-6 py-4">Laptop</td>
      <td className="px-6 py-4">
        <div className="flex  gap-3 justify-end items-center">
          <Link
            href="#"
            onClick={handleDelBtn}
            className="font-medium text-blue-600 dark:text-blue-500 hover:bg-gray-300 hover:scale-95 active:scale-95  hover:underline"
          >
            <Trash2 className="flex justify-center items-center size-7 border rounded p-2  " />
          </Link>
          <Link
            href={`/dashboard/inventory/${product.id}/edit`}
            className="font-medium text-blue-600 dark:text-blue-500 hover:bg-gray-300 hover:scale-95 active:scale-95  hover:underline"
          >
            <Pencil className="flex justify-center items-center size-7 border rounded p-2  " />
          </Link>

          <Link
            href={`/dashboard/inventory/${product.id}`}
            className="font-medium text-blue-600 dark:text-blue-500 hover:bg-gray-300 hover:scale-95 active:scale-95  hover:underline"
          >
            <ChevronRight className="flex justify-center items-center size-7 border rounded p-2 " />
          </Link>
        </div>
      </td>
    </tr>
  );
};

export default InventoryListTableRow;
