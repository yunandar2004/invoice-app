"use client";

import BreadCrumb from "@/components/BreadCrumb";
import InventoryEditSection from "../components/InventoryEditSection";
import DashboardLayout from "@/features/dashborad/components/DashboardLayout";
import { useParams } from "next/navigation";

const InventoryEditPage = () => {
  const {id} = useParams();
  return (
    <DashboardLayout>
      <BreadCrumb
        currentPageName="Edit Product"
        links={[{ pageName: "Inventory Module", path: "/dashboard/inventory" },{ pageName: "Product Details", path: `/dashboard/inventory/${id}` }]}
      />
      <InventoryEditSection />
    </DashboardLayout>
  );
};

export default InventoryEditPage;
