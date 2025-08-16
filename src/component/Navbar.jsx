import { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoChevronDownOutline } from "react-icons/io5";
import { IoMdClose } from "react-icons/io";
import { PiAirplaneTiltFill } from "react-icons/pi";
import { Link, NavLink } from "react-router";
function Navbar() {
  const [isDropdown, setIsDropdown] = useState(false);
  const [isNavbarOpen, setIsNavbarOpen] = useState(false);
  return (
    <>
      <nav
        className={`items-center bg-white fixed top-0 left-0 right-0 z-50 px-6 py-4 flex-col w-fit h-screen xl:flex-row 
          xl:items-center xl:w-full xl:h-auto ${
            isNavbarOpen ? "flex" : "hidden"
          } xl:flex xl:justify-between`}
      >
        <div className="">
          <IoMdClose
            className="xl:hidden w-6 h-6 text-red-500 cursor-pointer"
            onClick={() => setIsNavbarOpen(!isNavbarOpen)}
          />
        </div>
        <NavLink className="font-medium text-lg flex items-center gap-3" to="/">
          <PiAirplaneTiltFill className="w-13 h-13 " /> Flight n ticket
        </NavLink>
        <div className="text-astronaut flex flex-col gap-4 xl:flex-row xl:gap-6">
          <ul className="flex gap-3 items-center flex-col xl:flex-row xl:gap-4">
            <li className="nav-item active">
              <NavLink
                className="font-medium text-lg [&.active]:text-red-500"
                to="/"
              >
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="font-medium text-lg [&.active]:text-red-500"
                to="/about"
              >
                About
              </NavLink>
            </li>
            <li className="nav-item dropdown">
              <button
                className="font-medium text-lg flex items-center gap-1"
                onClick={() => setIsDropdown(!isDropdown)}
              >
                DESTINATIONS
                <IoChevronDownOutline className="w-3.5 h-3.5" />
              </button>
              {isDropdown && (
                <div
                  className="dropdown-menu absolute flex flex-col bg-white p-4 gap-1"
                  aria-labelledby="navbarDropdown"
                >
                  <NavLink
                    className="dropdown-item [&.active]:text-red-500"
                    to="/france"
                  >
                    France
                  </NavLink>
                  <NavLink
                    className="dropdown-item [&.active]:text-red-500"
                    to="/canada"
                  >
                    Canada
                  </NavLink>
                  <div className="dropdown-divider"></div>
                  <NavLink
                    className="dropdown-item [&.active]:text-red-500"
                    to="/europe"
                  >
                    Europe
                  </NavLink>
                </div>
              )}
            </li>
            <li className="nav-item">
              <NavLink
                className="font-medium text-lg [&.active]:text-red-500"
                to="/international-travel-deals"
              >
                International Travel Deals
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="font-medium text-lg [&.active]:text-red-500"
                to="/contact-us"
              >
                Contact Us
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="font-medium text-lg [&.active]:text-red-500"
                to="/refund-policy"
              >
                Refunds Policy
              </NavLink>
            </li>
          </ul>
          <button
            className="bg-light-green py-2.5 px-4 rounded-sm text-white text-xs"
            type="submit"
          >
            Call Now +1 (877) 418-3652
          </button>
        </div>
      </nav>
      <div className="py-1 px-2">
        <button
          className="xl:'hidden flex items-center justify-center bg-white p-2 rounded-md shadow-md"
          onClick={() => setIsNavbarOpen(!isNavbarOpen)}
        >
          <GiHamburgerMenu className="w-6 h-6" />
        </button>
      </div>
    </>
  );
}

export default Navbar;
