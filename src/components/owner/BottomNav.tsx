"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Users, CheckCircle, IndianRupee, Menu } from "lucide-react";

export function BottomNav() {
  const pathname = usePathname();

  const navItems = [
    { href: "/owner/home", icon: Home, label: "Home" },
    { href: "/owner/members", icon: Users, label: "Members" },
    { href: "/owner/attendance", icon: CheckCircle, label: "Attendance" },
    { href: "/owner/payments", icon: IndianRupee, label: "Payments" },
    { href: "/owner/more", icon: Menu, label: "More" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-border-light safe-bottom z-50">
      <div className="max-w-lg mx-auto px-2 h-16 flex items-center justify-between">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center flex-1 h-full gap-1 transition-colors ${
                isActive ? "text-primary-600" : "text-text-muted hover:text-text-secondary"
              }`}
            >
              <div
                className={`flex items-center justify-center w-10 h-8 rounded-full ${
                  isActive ? "bg-primary-50" : "bg-transparent"
                }`}
              >
                <Icon className={`h-6 w-6 ${isActive ? "fill-primary-50" : ""}`} />
              </div>
              <span className={`text-[10px] font-medium ${isActive ? "text-primary-700" : ""}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
