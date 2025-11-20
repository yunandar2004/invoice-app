import { ChevronRight, Home } from "lucide-react";
import Link from "next/link";
import React from "react";

const BreadCrumb = ({ currentPageName = "New Page", links = [] }) => {
  return (
    <nav className="flex mb-3 pb-3 border-b border-gray-400 dark:border-gray-700 " aria-label="Breadcrumb">
      <ol className="inline-flex items-center space-x-1 md:space-x-2 rtl:space-x-reverse">
        <li className="inline-flex items-center">
          <Link
            href="/dashboard"
            className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-blue-600 dark:text-gray-400 dark:hover:text-white"
          >
            <Home className="size-4" />
            Home
          </Link>
        </li>
        {links.map((el, index) => (
          <li key={index}>
            <div className="flex items-center">
              <ChevronRight className="size-4" />
              <a
                href={`${el.path}`}
                className="ms-1 text-sm font-medium text-gray-700 hover:text-blue-600 md:ms-2 dark:text-gray-400 dark:hover:text-white"
              >
                {el.pageName}
              </a>
            </div>
          </li> 
        ))}
        <li aria-current="page">
          <div className="flex items-center">
            <ChevronRight className="size-4" />
            <span className="ms-1 text-sm font-medium text-gray-500 md:ms-2 dark:text-gray-400">
              {currentPageName}
            </span>
          </div>
        </li>
      </ol>
    </nav>
  );
};

export default BreadCrumb;
