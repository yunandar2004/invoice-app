import React, { useEffect, useState } from "react";
import InventoryTableSection from "./InventoryTableSection";
import InventorySectionBar from "./InventorySectionBar";
// import useSWR from "swr";
// import { productApiUrl, productFetcher } from "@/services/products";
// import { ArrowLeft, ArrowRight } from "lucide-react";
import ProductSkeletonLoader from "./ProductSkeletonLoader";
// import { useSearchParams } from "next/navigation";
import InventoryPagination from "./InventoryPagination";
import useProduct from "../hook/useProduct";

const InventoryList = () => {
  const {
    products,
    productLoading,
    productError,
    setFetchURL,
    handlePaginate,
    handleLimit,
    limitRef,
    handleClearSearch,
    handleSearch,
    searchParams,
    searchRef,
  } = useProduct();
  // const searchParams = useSearchParams();
  // const [fetchURL, setFetchURL] = useState(productApiUrl);
  // const { data, isLoading, error } = useSWR(fetchURL, productFetcher);

  // // const handleNext = (params) => {
  // //   const currentPage = parseInt(data?.meta?.current_page);
  // //   const lastPage = parseInt(data?.meta?.last_page);
  // //   const nextPage = currentPage + 1 < lastPage ? currentPage + 1 : lastPage;
  // //   setFetchURL(`${productApiUrl}?limit=5&page=${nextPage}`);
  // // };
  // // const handlePrevious = (params) => {
  // //   const currentPage = parseInt(data?.meta?.current_page);
  // //   const lastPage = parseInt(data?.meta?.last_page);
  // //   const nextPage = currentPage - 1 > 1 ? currentPage - 1 : 1;
  // //   setFetchURL(`${productApiUrl}?limit=5&page=${nextPage}`);
  // // };

  // useEffect(() => {
  //   setFetchURL(`${productApiUrl}?${searchParams}`);
  // }, []);

  if (productLoading) {
    return (
      <div>
        <ProductSkeletonLoader />
      </div>
    );
  }
  // console.log(data);
  return (
    <>
      <h3 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">
        Inventory List
      </h3>
      <InventorySectionBar
        handleClearSearch={handleClearSearch}
        handleSearch={handleSearch}
        searchParams={searchParams}
        searchRef={searchRef}
      />
      <InventoryTableSection products={products?.data} />

      <InventoryPagination
        data={products}
        limitRef={limitRef}
        handleLimit={handleLimit}
        handlePaginate={handlePaginate}
      />
    </>
  );
};

export default InventoryList;
