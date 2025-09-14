import React from "react";
import Topbar from "./Topbar";
import Pagenav from "./Pagenav";
import { Link, useLocation } from "react-router-dom";

const routeNameMap = {
  about: "About Us",
  services: "Our Services",
  detail2: "Service Detail 2",
  detail3: "Service Detail 3",
  team: "Our Team",
  detail: "Team Detail",
  blogs: "Blogs",
  contact: "Contact Us",
};

function Pagehero() {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  const currentPage = pathnames[pathnames.length - 1] || "home";
  const pageTitle = routeNameMap[currentPage] || currentPage;

  return (
    <div className="bg-gradient-to-r from-[#1C3675] to-[#0C254B] w-full h-[60vh] mb-15 max-sm:h-auto max-sm:pb-10">
      <div className="max-sm:opacity-0"><Topbar /></div>
      <Pagenav />

      {/* Dynamic Heading */}
      <h1 className="text-white text-6xl font-bold text-center pt-20 capitalize max-sm:text-3xl max-sm:pt-10">
        {pageTitle}
      </h1>

      {/* Breadcrumb */}
      <nav className="mt-6 max-sm:mt-4">
        <ul className="flex justify-center gap-2 text-white max-sm:flex-wrap max-sm:text-sm">
          <li>
            <Link to="/" className="hover:underline">
              Home
            </Link>
          </li>

          {pathnames.map((name, index) => {
            const routeTo = `/${pathnames.slice(0, index + 1).join("/")}`;
            const isLast = index === pathnames.length - 1;
            const label = routeNameMap[name] || name;

            return (
              <li key={routeTo} className="flex gap-2">
                <span>&gt;</span>
                {isLast ? (
                  <span className="text-gray-300">{label}</span>
                ) : (
                  <Link to={routeTo} className="hover:underline">
                    {label}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

export default Pagehero;
