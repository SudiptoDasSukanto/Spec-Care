import { HiMenu, HiX } from "react-icons/hi";
import { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";
import LoginRegister from "../LoginRegister";
import UserProfileCard from "./UserProfileCard";

export const Navber = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };
  useEffect(() => {
    const data = localStorage.getItem("user");
    setUser(JSON.parse(data));
  }, []);

  const menuItems = [
    { name: "Home", route: "/" },
    { name: "Professionals", route: "/professional" },
    { name: "Event", route: "/event" },
    { name: "Blog", route: "/blog" },
    { name: "About", route: "/about" },
  ];

  return (
    <header className="w-full bg-[#17784b] z-50 sticky top-0">
      <div className="mx-auto text-white max-w-screen-xl flex items-center justify-between md:justify-start gap-16 py-3 px-2">
        <div className="logo">
          <Link to={"/"}>
            <h1 className="text-2xl font-bold tracking-tighter">
              <img src="/logo.png" alt="SpecCare" className="w-40" />
            </h1>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="md:flex items-center justify-evenly w-full hidden">
          <ul className="nav_menu flex items-center gap-8 uppercase font-bold">
            {menuItems.map((element, index) => (
              <li key={index} className="hover:scale-110 duration-300">
                <NavLink
                  to={element.route}
                  className={({ isActive }) =>
                    isActive
                      ? "text-[#ffc20f] duration-300 transform "
                      : "text-white"
                  }
                >
                  {element.name}
                </NavLink>
              </li>
            ))}
            {user ? (
              <li className="hover:scale-110 duration-300">
                <NavLink
                  to="/chat"
                  className={({ isActive }) =>
                    isActive ? "text-[#ffc20f]" : "text-white"
                  }
                >
                  Chat
                </NavLink>
              </li>
            ) : (
              <li className="hover:scale-110 duration-300">
                <NavLink
                  to="/contact"
                  className={({ isActive }) =>
                    isActive ? "text-[#ffc20f]" : "text-white"
                  }
                >
                  Contact
                </NavLink>
              </li>
            )}
          </ul>

          <div className="flex items-center gap-5 menuSearch">
            <div className="search flex items-center gap-3">
              <FaSearch />
              <input
                type="text"
                className="rounded-full px-3 py-1"
                placeholder="SEARCH"
              />
            </div>
            {!user && (
              <button
                onClick={openModal}
                className="bg-[#ffc20f] text-white px-4 py-2 rounded"
              >
                Login
              </button>
            )}
            <LoginRegister isOpen={isModalOpen} onClose={closeModal} />
          </div>
          <div className="user">
            {user && (
              <UserProfileCard
                firstName={user.firstName}
                lastName={user.lastName}
                image={user.dp}
                role={user.role}
              />
            )}
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <div className="menubar md:hidden visible" onClick={toggleMenu}>
          {menuOpen ? (
            <HiX className="text-4xl" />
          ) : (
            <HiMenu className="text-4xl" />
          )}
        </div>

        {/* Mobile Menu */}
        <div
          className={`fixed top-0 left-0 w-2/3 bg-[#17784b] h-full z-50 transform transition-transform duration-300 ease-in-out ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          } md:hidden`}
        >
          <div className="p-5">
            <h1 className="text-2xl font-bold tracking-tighter text-white">
              SpecCare.
            </h1>
            <ul className="mt-8 space-y-4 text-white">
              {menuItems.map((element, index) => (
                <li key={index}>
                  <NavLink
                    to={element.route}
                    className={({ isActive }) =>
                      isActive ? "text-[#ffc20f]" : "text-white"
                    }
                    onClick={toggleMenu}
                  >
                    {element.name}
                  </NavLink>
                </li>
              ))}
              {user && (
                <li>
                  <NavLink
                    to="/profile"
                    className={({ isActive }) =>
                      isActive ? "text-[#ffc20f]" : "text-white"
                    }
                    onClick={toggleMenu}
                  >
                    Profile
                  </NavLink>
                </li>
              )}
            </ul>
            <div className="mt-8 text-white">
              <div className="search flex items-center gap-3 mb-4">
                <FaSearch />
                <input
                  type="text"
                  className="rounded-full w-full px-3 py-1 text-black"
                  placeholder="SEARCH"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
