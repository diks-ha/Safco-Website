"use client";
import React from "react";
import { Sidebar } from "./Sidebar";
import { useState } from "react";
import { HiBars3 } from "react-icons/hi2";
import Cookies from "js-cookie";
import { navigationItems } from "@/data/mockData";
import { usePathname, useRouter } from "next/navigation";

export default function AdminNavbar({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const router = useRouter();

  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  const onLogout = () => {
    Cookies.remove("token");
    Cookies.remove("access");
    router.push("/login");
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <button
        aria-label="Close navigation menu"
        className={`fixed inset-0 z-40 ${isMobileNavOpen ? "bg-black/40" : "hidden"} lg:hidden`}
        onClick={() => setIsMobileNavOpen((current) => !current)}
      />

      <Sidebar isMobileOpen={isMobileNavOpen} setIsMobileNavOpen={setIsMobileNavOpen} />

      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <header className="mb-8 flex items-center justify-between">
          <div>
            {/* <p className="text-sm font-medium uppercase tracking-wider text-slate-500">
              Safco Admin Panel
            </p> */}

            <h1 className="mt-1 text-3xl font-bold text-slate-900">
              {
                navigationItems.find((current) => current.href == pathname)
                  ?.label
              }
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onLogout}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-100"
            >
              Logout
            </button>

            <button
              aria-label="Open navigation menu"
              className="rounded-lg border border-slate-300 p-2 lg:hidden"
              onClick={() => setIsMobileNavOpen((current) => !current)}
            >
              <HiBars3 className="h-6 w-6" />
            </button>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}
