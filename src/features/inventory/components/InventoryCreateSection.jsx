import React from "react";
import ProductCreateForm from "./ProductCreateForm";

const InventoryCreateSection = () => {
  return (
    <>
      <h3 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">
        Create Product
      </h3>
      <ProductCreateForm />
    </>
  );
};

export default InventoryCreateSection;
