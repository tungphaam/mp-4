"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavBar() {
  const pathname = usePathname();

  return (
    <nav className="w-full sticky top-0 bg-gray-900 text-white px-6 py-4 flex gap-6 shadow-md z-50">
      <NavLink href="/" label="🎬 Home" active={pathname === "/"} />
      <NavLink href="/about" label="ℹ️ About" active={pathname === "/about"} />
    </nav>
  );
}

function NavLink({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`transition duration-200 ${
        active
          ? "font-bold text-yellow-400 border-b-2 border-yellow-400"
          : "text-gray-300 hover:text-white"
      }`}
    >
      {label}
    </Link>
  );
}

