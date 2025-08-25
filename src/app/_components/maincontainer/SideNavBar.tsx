import React, { useState } from "react";
import { IoClose } from "react-icons/io5";
import { GiHamburgerMenu } from "react-icons/gi";
import Link from "next/link";

const SideNavBar = () => {
  const [isOpenNav, setIsOpenNav] = useState<boolean>(true);

  const module = [
    { name: "Dashboard", link: "/dashboard" },
    { name: "POS", link: "/pos" },
    { name: "Products", link: "/products" },
    { name: "Orders", link: "/orders" },
    { name: "Customers", link: "/customers" },
    { name: "Reports", link: "/reports" },
    { name: "Settings", link: "/settings" },
  ];

  const handleOpenNav = () => {
    setIsOpenNav(!isOpenNav);
  };
  return (
    <div
      className={
        isOpenNav
          ? "bg-amber-200 w-3xs h-screen flex flex-col "
          : "bg-transparent w-15 h-screen flex flex-col "
      }
    >
      <button
        className="btn btn-circle self-end bg-amber-500 m-2"
        onClick={handleOpenNav}
      >
        {isOpenNav ? <IoClose /> : <GiHamburgerMenu />}
      </button>
      <div className={isOpenNav ? "visible" : "hidden"}>
        <ul className="list">
          {module.map((mod, index) => (
            <li key={index} className="list-row">
              <Link href={mod.link}>{mod.name}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SideNavBar;
