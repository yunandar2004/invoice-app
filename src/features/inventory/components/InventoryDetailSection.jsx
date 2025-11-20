"use client";
import { productApiUrl, productFetcher } from "@/services/products";
import Link from "next/link";
import { useParams } from "next/navigation";
import React from "react";
import useSWR from "swr";

const InventoryDetailSection = () => {
  const { id } = useParams();
  const { data, isLoading, error } = useSWR(
    `${productApiUrl}/${id}`,
    productFetcher
  );
  if (isLoading) {
    return <div>Loading...</div>;
  }
  return (
    <section>
      <h3 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">
        Product Details
      </h3>
      <table className="mb-5">
        <tbody>
          <tr className="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700 border-gray-200">
            <th
              scope="row"
              className="px-6 py-4  font-bold text-xl   text-gray-900 whitespace-nowrap dark:text-white"
            >
              Product Name
            </th>

            <td className="px-6 py-4">{data?.data?.product_name}</td>
          </tr>
          <tr className="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700 border-gray-200">
            <th
              scope="row"
              className="px-6 py-4  font-bold text-xl   text-gray-900 whitespace-nowrap dark:text-white"
            >
              Product Price
            </th>

            <td className="px-6 py-4">{data?.data?.price}</td>
          </tr>
          <tr className="odd:bg-white  odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700 border-gray-200">
            <th
              scope="row"
              className="px-6 py-4  font-bold text-xl   text-gray-900 whitespace-nowrap dark:text-white"
            >
              Created at
            </th>

            <td className="px-6 py-4">{data?.data?.created_at}</td>
          </tr>
        </tbody>
      </table>

      <Link
        href={`/dashboard/inventory/${id}/edit`}
        className=" py-2.5 px-5 me-2 mb-2 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700"
        type="button"
      >
        Edit
      </Link>
    </section>
  );
};

export default InventoryDetailSection;
