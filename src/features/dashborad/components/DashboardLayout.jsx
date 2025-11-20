"use client";
import React, { useEffect } from "react";
import DashboardSection from "./DashboardSection";
import DashboardSideBar from "./DashboardSideBar";
import useAccountStore from "@/stores/useAccountStore";
import { useRouter } from "next/navigation";

const DashboardLayout = ({ children }) => {
  // const { token, setToken } = useAccountStore();
  // useEffect(() => {
  //   if (token) {
  //     console.log("you have been login");
  //   } else {
  //     console.log("you have not been login");
  //   }
  // }, [token]);

  // console.log(JSON.parse(localStorage.getItem("token")).state.token);

  const { token } = useAccountStore.getState();
  const route = useRouter();
  useEffect(() => {
    if (!token) {
      route.push("/login")
    }
  }, [token]);

  return (
    <>
      <div className="p-5">

        {children}
      </div>
    </>
  );
};

export default DashboardLayout;
