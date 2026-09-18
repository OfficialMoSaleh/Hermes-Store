import React, { useState } from "react";
import Nav from "./Nav.jsx";
import MobileNav from "./MobileNav.jsx";

const ResponsiveNav = () => {
  const [showNav, setShowNav] = useState(false);
  const openNavHandler = () => setShowNav(true);
  const closeNavHandler = () => setShowNav(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-xs">
        <Nav openNav={openNavHandler} />
      </header>
      <MobileNav showNav={showNav} closeNav={closeNavHandler} />
    </>
  );
};

export default ResponsiveNav;