"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
  { href: "/admin/properties/new", label: "Add Property", icon: "M12 4v16m8-8H4" },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/admin");
  };

  return (
    <aside className="w-64 min-h-screen bg-[#111] border-r border-white/5 flex flex-col">
      <div className="p-6 border-b border-white/5">
        <Link href="/admin/dashboard" className="font-serif text-xl tracking-[0.15em] text-off-white">
          {siteConfig.name}
        </Link>
        <p className="text-[10px] tracking-[0.2em] uppercase text-off-white/30 mt-1">Admin</p>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 text-sm rounded-sm transition-colors",
                active
                  ? "bg-gold/10 text-gold"
                  : "text-off-white/50 hover:text-off-white hover:bg-white/5"
              )}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
              </svg>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/5">
        <Link
          href="/"
          className="flex items-center gap-3 px-4 py-3 text-sm text-off-white/30 hover:text-off-white/60 transition-colors"
        >
          View Site
        </Link>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 text-sm text-red-400/60 hover:text-red-400 transition-colors w-full text-left"
        >
          Sign Out
        </button>
      </div>
    </aside>
  );
}
