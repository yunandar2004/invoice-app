import BreadCrumb from "@/components/BreadCrumb";
import DashboardLayout from "@/features/dashborad/components/DashboardLayout";
import React from "react";
import InventoryDetailSection from "../components/InventoryDetailSection";

const InventoryDetailsPage = () => {
  return (
    <DashboardLayout>
      <BreadCrumb
        currentPageName="Product Details"
        links={[{ pageName: "Inventory Module", path: "/dashboard/inventory" }]}
      />

      <InventoryDetailSection />
    </DashboardLayout>
  );
};

export default InventoryDetailsPage;
