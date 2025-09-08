"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiUsers, FiFilm, FiMenu, FiX } from "react-icons/fi";
import { useState } from "react";

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const navItems = [
    { name: "Users", href: "/admin/users", icon: <FiUsers /> },
    { name: "Movies", href: "/admin/movies", icon: <FiFilm /> },
  ];

  return (
    <>
      {/* Menu icon on mobile */}
      <button
        onClick={() => setOpen(true)}
        className="md:hidden fixed top-4 left-4 z-40 text-black p-2 rounded flex items-center justify-center"
        aria-label="Open sidebar"
      >
        <FiMenu size={20} color="black" />
      </button>
      {/* Sidebar */}
      <aside
        className={`bg-black text-white flex flex-col w-64 h-full fixed top-0 left-0 z-30 transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 md:static md:h-screen`}
      >
        {/* Close icon for mobile */}
        <div className="md:hidden flex justify-end items-center p-4">
          <button
            onClick={() => setOpen(false)}
            className="p-2 rounded flex items-center justify-center"
            aria-label="Close sidebar"
          >
            <FiX size={20} color="white" />
          </button>
        </div>
        {/* Sidebar title for desktop */}
        <div className="p-4 text-2xl font-bold border-b border-gray-700 hidden md:block">
          Netflix Admin
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2 p-2 rounded-lg transition-colors ${
                  isActive ? "bg-red-600" : "hover:bg-gray-800"
                }`}
                onClick={() => setOpen(false)}
              >
                {item.icon}
                <span className="text-base">{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}