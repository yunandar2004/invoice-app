"use client";

import { productApiUrl, productFetcher } from "@/services/products";
import { debounce } from "lodash";
import { Link } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import useSWR from "swr";

const useProduct = () => {
  const limitRef = useRef();
  const router = useRouter();
  const searchRef = useRef();
  const searchParams = useSearchParams();
  const [fetchURL, setFetchURL] = useState(productApiUrl);
  const {
    data: products,
    isLoading: productLoading,
    error: productError,
  } = useSWR(fetchURL, productFetcher);

  useEffect(() => {
    setFetchURL(`${productApiUrl}?${searchParams}`);
    if (searchParams.get("q")) {
      //  searchRef.current && {searchRef.current.value = searchParams.get("q")}
      searchRef.current && (searchRef.current.value = searchParams.get("q"));
    }
  }, [searchParams]);
  // const searchParams = useSearchParams();

  const handleClearSearch = () => {
    searchRef.current.value = "";
    const params = new URLSearchParams(searchParams.toString());
    params.delete("q");
    router.push(`?${params}`);
    setFetchURL(`${productApiUrl}?${params}`);
  };
  const handleSearch = debounce((event) => {
    const q = event.target.value;
    const params = new URLSearchParams(searchParams.toString());
    params.set("q", q);
    router.push(`?${params}`);
    setFetchURL(`${productApiUrl}?${params}`);
  }, 500);

  //   const handlePaginate = async (link) => {
  //     // const url = new URL(link);
  //     const url = new URL(link);
  //     router.push(`${url.search}`);
  //     // setFetchURL(`${productApiUrl}?${url.search}`);
  //   };

  const handlePaginate = async (link) => {
    if (!link) return;

    try {
      const url = new URL(link); // absolute URL only
      router.push(`${url.search}`);
    } catch {
      const url = new URL(link, window.location.origin); // fallback for relative URLs
      router.push(`${url.search}`);
    }
  };

  const handleLimit = () => {
    const paramObj = Object.fromEntries(searchParams.entries());
    const currentSearchParams = new URLSearchParams({
      ...paramObj,
      limit: limitRef.current.value,
      page: 1,
    });
    const newQueryString = currentSearchParams.toString();
    router.push(`?${newQueryString}`);
    // setFetchURL(`${productApiUrl}?${newQueryString}`);
  };
  return {
    products,
    productLoading,
    productError,
    setFetchURL,
    searchParams,
    productApiUrl,
    fetchURL,
    router,
    searchRef,
    handleClearSearch,
    handleSearch,
    handlePaginate,
    limitRef,
    handleLimit,
  };
};

export default useProduct;
