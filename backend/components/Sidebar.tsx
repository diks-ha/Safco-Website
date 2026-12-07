import {
  HiArchiveBox,
  HiChatBubbleLeftRight,
  HiDocumentText,
  HiQueueList,
  HiRectangleStack,
  HiSquares2X2,
} from "react-icons/hi2";

import { navigationItems } from "@/data/mockData";
import Link from "next/link";
import { usePathname } from "next/navigation";


export function Sidebar({
  isMobileOpen,
  setIsMobileNavOpen,
}: {
  isMobileOpen: boolean;
  setIsMobileNavOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const pathname = usePathname();

  return (
    <aside className={`sidebar ${isMobileOpen ? "is-open" : ""}`}>
      <div className="sidebar__brand">
        <div className="brand-badge">EC</div>
        <div>
          <p className="sidebar__eyebrow">Safco</p>
          <h2>Catalog Admin</h2>
        </div>
      </div>

      <nav className="sidebar__nav">
        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <Link key={item.id} href={item.href} onClick={() => setIsMobileNavOpen((current) => !current)}>
              <span
                className={`flex items-center gap-2 rounded-lg px-4 py-3 font-bold  ${
                  pathname === item.href
                    ? "bg-black text-white"
                    : "text-gray-700 hover:bg-gray-200"
                }`}
              >
                <Icon />
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
