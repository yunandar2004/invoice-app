"use client";

import BreadCrumb from "@/components/BreadCrumb";
import DashboardLayout from "@/features/dashborad/components/DashboardLayout";
import InventoryList from "../components/InventoryList";

const InventoryPage = () => {
  return (
      <DashboardLayout>
        <BreadCrumb currentPageName="Inventory Module"></BreadCrumb>
        <InventoryList/>
      </DashboardLayout>
  );
};

export default InventoryPage;
