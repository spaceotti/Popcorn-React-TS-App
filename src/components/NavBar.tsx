import type { ReactNode } from "react";

type NavBarProps = {
  children: ReactNode;
};

const NavBar = ({ children }: NavBarProps) => {
  return <nav className="nav-bar">{children}</nav>;
};

export default NavBar;
