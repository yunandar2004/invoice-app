"use client";
import { productApiUrl } from "@/services/products";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useRef } from "react";
import useProduct from "../hook/useProduct";

const InventoryPagination = ({
  data,
  limitRef,
  handleLimit,
  handlePaginate,
}) => {
  // const { limitRef, handlePaginate, handleLimit } = useProduct();
  // const router = useRouter();
  // const limitRef = useRef();
  // const searchParams = useSearchParams();
  // const handleNext = async () => {
  //   const url = new URL(data?.links?.next);
  //   router.push(`${url.search}`);
  //   setFetchURL(`${productApiUrl}?${url.search}`);
  // };
  // const handlePrevious = async () => {
  //   const url = new URL(data?.links?.prev);
  //   router.push(`${url.search}`);
  //   setFetchURL(`${productApiUrl}?${url.search}`);
  // };

  // const handleLimit = () => {
  //   const paramObj = Object.fromEntries(searchParams.entries());
  //   const currentSearchParams = new URLSearchParams({
  //     ...paramObj,
  //     limit: limitRef.current.value,
  //     page: 1,
  //   });
  //   const newQueryString = currentSearchParams.toString();
  //   router.push(`?${newQueryString}`);
  //   setFetchURL(`${productApiUrl}?${newQueryString}`);
  // };
  return (
    <div className="flex justify-between items-center mt-3">
      <div className="flex gap-3 justify-center items-center">
        <p>Total {data?.meta?.total ?? 0}</p>
        <p>
          Page: {data?.meta?.current_page ?? 0}/{data?.meta?.last_page ?? 0}
        </p>
        <div className="">
          <select
            ref={limitRef}
            onChange={handleLimit}
            className="flex items-center justify-center px-2 w-14 h-8  text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
          >
            <option>5</option>
            <option value="10">10</option>
            <option value="20">20</option>
          </select>
        </div>
      </div>
      <div className="flex gap-1">
        {/* Previous Button */}
        <button
          type="button"
          // onClick={handlePrevious}
          disabled={!data?.links?.prev}
          //   onClick={() => {
          //     setFetchURL(data?.links?.prev);
          //   }}
          onClick={() => {
            handlePaginate(data?.links?.prev);
          }}
          className="flex items-center justify-center px-3 h-8 me-3 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
        >
          <ArrowLeft className="w-3.5 h-3.5 me-2" />
          Previous
        </button>
        <button
          type="button"
          // onClick={handleNext}
          // disabled={data?.meta?.current_page === data?.meta?.last_page}
          disabled={!data?.links?.next}
          // onClick={() => {
          //   setFetchURL(data?.links?.next);
          // }}
          onClick={() => {
            handlePaginate(data?.links?.next);
          }}
          className="disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-gray-300 flex items-center justify-center px-3 h-8 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
        >
          Next
          <ArrowRight className="w-3.5 h-3.5 me-2" />
        </button>
      </div>
    </div>
  );
};

export default InventoryPagination;
