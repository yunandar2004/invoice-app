import React from "react";
import ProductEditForm from "./ProductEditForm";
import useSWR from "swr";
import { productApiUrl, productFetcher } from "@/services/products";
import { useParams } from "next/navigation";

const InventoryEditSection = () => {
  const { id } = useParams();
  const { data, isLoading, error } = useSWR(
    `${productApiUrl}/${id}`,
    productFetcher,
    productFetcher
  );

  if (isLoading)
    return (
      <form className="max-w-sm mx-auto animate-pulse">
        <div className="mb-5">
          <div className="h-4 w-32 mb-2 bg-gray-300 rounded dark:bg-gray-700"></div>
          <div className="h-10 bg-gray-200 rounded-lg dark:bg-gray-600"></div>
        </div>

        <div className="mb-5">
          <div className="h-4 w-40 mb-2 bg-gray-300 rounded dark:bg-gray-700"></div>
          <div className="h-10 bg-gray-200 rounded-lg dark:bg-gray-600"></div>
        </div>

        <div className="flex items-center mb-5 space-x-2">
          <div className="w-4 h-4 bg-gray-300 rounded dark:bg-gray-700"></div>
          <div className="h-4 w-48 bg-gray-300 rounded dark:bg-gray-700"></div>
        </div>

        <div className="h-10 w-full bg-gray-300 rounded-lg dark:bg-gray-600"></div>
      </form>
    );

  return (
    <>
      <h3 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">
        Edit Product
      </h3>
      <ProductEditForm product={data?.data}/>
    </>
  );
};

export default InventoryEditSection;
