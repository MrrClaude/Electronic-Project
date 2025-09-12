import React from "react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./ui/navigation-menu";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
   <div className="flex justify-between m">
    <div className="flex  items-center">
      <img className="rounded-full w-[50px] overflow-hidden object-cover" src="logo.png" alt="" />
      <h1>lamborghini</h1>
    </div>
     <NavigationMenu>
     <NavigationMenuList>
        <navigationMenuItem >
          
        </navigationMenuItem>
        <NavigationMenuItem className="flex space-x-5">
          <NavigationMenuLink asChild>
            <Link to="/">Home</Link>
          </NavigationMenuLink>
          <NavigationMenuLink asChild>
            <Link to="/about">About</Link>
          </NavigationMenuLink>
          <NavigationMenuLink asChild>
            <Link to="/contact">Contact</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
    <div className="flex space-x-5">
      <button type="button">Login</button>
      <button type="">Register</button>
      <button>Theme</button>
    </div>
   </div>
  );
};

export default Navbar;
