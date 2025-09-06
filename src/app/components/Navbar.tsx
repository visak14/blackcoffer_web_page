"use client";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

type MenuItem = {
  label: string;
  href?: string;
  submenu?: { label: string; href: string }[];
};

const menuItems: MenuItem[] = [
  {
    label: "Who we are",
    submenu: [
      { label: "About Us", href: "/about" },
      { label: "Our Team", href: "/team" },
    ],
  },
  {
    label: "What we do",
    submenu: [
      { label: "Services", href: "/services" },
      { label: "Industries", href: "/industries" },
    ],
  },
  {
    label: "Insights",
    submenu: [
      { label: "Blog", href: "/blog" },
      { label: "Case Studies", href: "/cases" },
    ],
  },
  {
    label: "Careers",
    submenu: [
      { label: "Open Roles", href: "/careers" },
      { label: "Life at Company", href: "/life" },
    ],
  },
];

export default function Navbar() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-black text-white border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold">Blackcoffer</div>

        <ul className="hidden md:flex gap-6 items-center">
          {menuItems.map((item, index) => (
            <li key={index} className="relative group">
              <button
                onMouseEnter={() => setOpenIndex(index)}
                onMouseLeave={() => setOpenIndex(null)}
                className="flex items-center gap-1 hover:text-blue-400 transition"
              >
                {item.label}
                {item.submenu && <ChevronDown className="w-4 h-4" />}
              </button>
              {item.submenu && openIndex === index && (
                <ul
                  className="absolute top-full left-0 bg-gray-900 mt-2 rounded-lg shadow-lg p-3 space-y-2 min-w-[180px]"
                  onMouseEnter={() => setOpenIndex(index)}
                  onMouseLeave={() => setOpenIndex(null)}
                >
                  {item.submenu.map((sub, i) => (
                    <li key={i}>
                      <a
                        href={sub.href}
                        className="block px-3 py-2 rounded hover:bg-gray-800 hover:text-blue-400 transition"
                      >
                        {sub.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-4">
          <button>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-4.35-4.35M16.65 16.65A7.5 7.5 0 1116.65 2a7.5 7.5 0 010 14.65z"
              />
            </svg>
          </button>
          <button className="border border-gray-700 px-4 py-2 rounded hover:bg-gray-800 transition">
            Contact Us
          </button>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden focus:outline-none"
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-black px-4 pb-6 space-y-4">
          {menuItems.map((item, index) => (
            <div key={index}>
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex justify-between items-center py-2 text-left hover:text-blue-400"
              >
                <span>{item.label}</span>
                {item.submenu && <ChevronDown className="w-4 h-4" />}
              </button>

              {item.submenu && openIndex === index && (
                <ul className="pl-4 mt-2 space-y-2 border-l border-gray-700">
                  {item.submenu.map((sub, i) => (
                    <li key={i}>
                      <a
                        href={sub.href}
                        className="block py-1 text-gray-300 hover:text-blue-400"
                      >
                        {sub.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          <div className="pt-4 border-t border-gray-700">
            <button className="w-full text-left border border-gray-700 px-4 py-2 rounded hover:bg-gray-800 transition">
              Contact Us
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
