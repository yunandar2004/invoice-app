import React from "react";
import InventoryListTableRow from "./InventoryListTableRow";
import InventoryEmptyRow from "./InventoryEmptyRow";

const InventoryTableSection = ({products }) => {
  return (
    <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
      <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
          <tr>
            <th scope="col" className="px-6 py-3">
              #
            </th>
            <th scope="col" className="px-6 py-3">
              Product Name
            </th>
            <th scope="col" className="px-6 py-3 ">
              Price
            </th>
            <th scope="col" className="px-6 py-3 ">
              Category
            </th>
            <th scope="col" className="px-6 py-3 text-end">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
            <InventoryEmptyRow />
          {products?.map((product) => {
            return <InventoryListTableRow key={product.id} product={product} />;
          })}
        </tbody>
      </table>
    </div>
  );
};

export default InventoryTableSection;
