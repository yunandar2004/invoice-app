"use client";

import BreadCrumb from "@/components/BreadCrumb";
import DashboardLayout from "@/features/dashborad/components/DashboardLayout";
import InventoryCreateSection from "../components/InventoryCreateSection";

const InventoryCreatePage = () => {
  return (
    <DashboardLayout>
      <BreadCrumb
        currentPageName="Create Product"
        links={[{ pageName: "Inventory Module", path: "/dashboard/inventory" }]}
      />

      <InventoryCreateSection />
    </DashboardLayout>
  );
};

export default InventoryCreatePage;
