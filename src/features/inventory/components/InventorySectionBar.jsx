// import { productApiUrl } from "@/services/products";
// import { debounce } from "lodash";
import { Plus, X } from "lucide-react";
// import { URLSearchParams } from "next/dist/compiled/@edge-runtime/primitives/url";
import Link from "next/link";
import useProduct from "../hook/useProduct";
// import { useRouter, useSearchParams } from "next/navigation";
// import React, { useEffect, useRef } from "react";

const InventorySectionBar = (
  {
  handleClearSearch,
  handleSearch,
  searchParams,
  searchRef,
}
) => {
  // const { handleClearSearch, handleSearch, searchParams, searchRef } = useProduct();
  // const searchParams = useSearchParams();
  // const router = useRouter();
  // const searchRef = useRef();
  // useEffect(() => {
  //   if (searchParams.get("q")) {
  //     searchRef.current.value = searchParams.get("q");
  //   }
  // }, []);
  // const handleClearSearch = () => {
  //   searchRef.current.value = "";
  //   const params = new URLSearchParams(searchParams.toString());
  //   params.delete("q");
  //   router.push(`?${params}`);
  //   setFetchURL(`${productApiUrl}?${params}`);
  // };
  // const handleSearch = debounce((event) => {
  //   const q = event.target.value;
  //   const params = new URLSearchParams(searchParams.toString());
  //   params.set("q", q);
  //   router.push(`?${params}`);
  //   setFetchURL(`${productApiUrl}?${params}`);
  // }, 500);
  return (
    <div className="flex justify-between items-center mb-3">
      <div className="">
        <form
          className="flex items-center max-w-sm mx-auto"
          onChange={handleSearch}
        >
          <label htmlFor="simple-search" className="sr-only">
            Search
          </label>
          <div className="relative w-full ">
            <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
              <svg
                className="w-4 h-4 text-gray-500 dark:text-gray-400"
                aria-hidden=""
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 18 20"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5v10M3 5a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm0 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm12 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm0 0V6a3 3 0 0 0-3-3H9m1.5-2-2 2 2 2"
                />
              </svg>
            </div>
            <input
              type="text"
              id="simple-search"
              ref={searchRef}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full ps-10 p-2.5  dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="Search branch name..."
              required
            />
            {searchParams.get("q") && (
              <X
                onClick={handleClearSearch}
                className="absolute size-4 text-gray-500 top-1/2 -translate-y-1/2 right-2 active:scale-50 duration-200"
              />
            )}
          </div>
          <button
            type="submit"
            className="p-2.5 ms-2 text-sm font-medium text-white bg-blue-700 rounded-lg border border-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          >
            <svg
              className="w-4 h-4"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 20 20"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
              />
            </svg>
            <span className="sr-only">Search</span>
          </button>
        </form>
      </div>

      <Link href={"/dashboard/inventory/create"}>
        <button
          type="button"
          className="flex items-center justify-center gap-2 text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800"
        >
          Create
          <Plus className="size-4" />
        </button>
      </Link>
    </div>
  );
};

export default InventorySectionBar;
