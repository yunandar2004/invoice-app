import React from "react";

const ProductSkeletonLoader = () => {
  return (
    <table className=" mt-30 mb-3 w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 animate-pulse">
      <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
        <tr>
          <th scope="col" className="px-6 py-3">
            #
          </th>
          <th scope="col" className="px-6 py-3">
            Product Name
          </th>
          <th scope="col" className="px-6 py-3 text-end">
            Price
          </th>
          <th scope="col" className="px-6 py-3 text-end">
            Action
          </th>
        </tr>
      </thead>
      <tbody>
        {Array.from({ length: 5 }).map((_, i) => (
          <tr
            key={i}
            className="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700 border-gray-200"
          >
            <td className="px-6 py-4">
              <div className="h-4 w-6 bg-gray-300 dark:bg-gray-600 rounded" />
            </td>
            <td className="px-6 py-4">
              <div className="h-4 w-32 bg-gray-300 dark:bg-gray-600 rounded" />
            </td>
            <td className="px-6 py-4 text-end">
              <div className="h-4 w-16 ms-auto bg-gray-300 dark:bg-gray-600 rounded" />
            </td>
            <td className="px-6 py-4">
              <div className="flex justify-end items-center gap-1">
                <div className="size-7 rounded bg-gray-300 dark:bg-gray-600" />
                <div className="size-7 rounded bg-gray-300 dark:bg-gray-600" />
                <div className="size-7 rounded bg-gray-300 dark:bg-gray-600" />
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ProductSkeletonLoader;