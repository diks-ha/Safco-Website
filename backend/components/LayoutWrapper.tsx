"use client"
import { usePathname } from "next/navigation";
import AdminNavbar from "@/components/AdminNavbar";

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const noLayoutPages = ["/login"];

  if (noLayoutPages.includes(pathname)) {
    return <>{children}</>;
  }

  return <AdminNavbar children={children} />;
}