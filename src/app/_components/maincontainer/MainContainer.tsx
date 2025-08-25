import React, { useState } from "react";
import SideNavBar from "./SideNavBar";

interface MainContainerProps {
  children: React.ReactNode;
}

const MainContainer: React.FC<MainContainerProps> = ({ children }) => {
  return (
    <div className="w-screen h-screen flex">
      {/* side nav bar */}
      <SideNavBar />

      {/* main container */}
      <div className="w-full h-screen relative">{children}</div>
    </div>
  );
};

export default MainContainer;
