import React from "react";
import LogoutBtn from "../components/LogoutBtn";
import { Box } from "lucide-react";
import Link from "next/link";

const DashboardSection = () => {
  return (
    <div className="">
      <h1 className="text-3xl font-bold ">App Modules</h1>
      <Link href={"/dashboard/inventory"} className="active:scale-90 duration-200 grid grid-cols-2 my-7 rounded-md">
        <div className="flex items-center gap-2 bg-blue-100 p-5">
          <Box />
          <p>Inventory Module</p>
        </div>
      </Link>
      <LogoutBtn />
    </div>
  );
};

export default DashboardSection;
