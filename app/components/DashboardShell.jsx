"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function DashboardShell({ children }) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [desktopCollapsed, setDesktopCollapsed] = useState(false);
    const pathname = usePathname();
    // Close mobile drawer automatically on route change
    useEffect(() => {
        setMobileOpen(false);
    }, [pathname]);


    return (
        <div className="min-h-screen flex bg-slate-100 text-slate-900">
            {/* Mobile backdrop */}
            {mobileOpen && (
                <button
                    type="button"
                    aria-label="Close sidebar"
                    onClick={() => setMobileOpen(false)}
                    className="fixed inset-0 z-30 bg-black/40 lg:hidden"
                />
            )}

            {/* Sidebar: slide-over drawer on mobile, collapsible column on desktop */}
            <aside
                className={[
                    "fixed inset-y-0 left-0 z-40 bg-slate-900 text-white transition-all duration-200 flex flex-col",
                    mobileOpen ? "translate-x-0" : "-translate-x-full",
                    "lg:static lg:translate-x-0",
                    desktopCollapsed ? "lg:w-20" : "lg:w-64",
                    "w-64",
                ].join(" ")}
            >
                <div className="h-14 px-4 flex items-center justify-between border-b border-slate-800">
                    <span className="font-semibold truncate">
                        {desktopCollapsed ? "I C" : "Impex Consultants"}
                    </span>
                    <button
                        type="button"
                        aria-label="Close mobile menu"
                        onClick={() => setMobileOpen(false)}
                        className="lg:hidden px-2 py-1 rounded hover:bg-slate-800"
                    >
                        ✕
                    </button>
                </div>

                <nav className="p-3 space-y-1 flex-1">
                    <Link
                        href="/"
                        className={`block px-3 py-2 rounded ${pathname === "/" ? "bg-slate-800 text-white" : "hover:bg-slate-800"
                            }`}
                    >
                        {desktopCollapsed && !mobileOpen ? "🏠" : mobileOpen ? "🏠 Home" : "Home"}
                    </Link>
                    <Link
                        href="/services"
                        className={`block px-3 py-2 rounded ${pathname === "/services" ? "bg-slate-800 text-white" : "hover:bg-slate-800"
                            }`}
                    >
                        {desktopCollapsed && !mobileOpen ? "✈" : mobileOpen ? "✈ Services" : "Services"}
                    </Link>
                    <Link
                        href="/contactus"
                        className={`block px-3 py-2 rounded ${pathname === "/contactus" ? "bg-slate-800 text-white" : "hover:bg-slate-800"
                            }`}
                    >
                        {desktopCollapsed && !mobileOpen ? "👥" : mobileOpen ? "👥 Contact Us" : "Contact Us"}
                    </Link>
                </nav>
            </aside>

            {/* Main area */}
            <div className="flex-1 flex flex-col min-w-0">
                <header className="h-14 bg-white border-b border-slate-200 px-4 flex items-center gap-3">
                    {/* Mobile trigger */}
                    <button
                        type="button"
                        aria-label="Open sidebar"
                        onClick={() => setMobileOpen(true)}
                        className="lg:hidden px-2.5 py-1.5 rounded border border-slate-300"
                    >
                        ☰
                    </button>

                    {/* Desktop collapse toggle */}
                    <button
                        type="button"
                        aria-label="Toggle sidebar width"
                        onClick={() => setDesktopCollapsed((prev) => !prev)}
                        className="hidden lg:inline-flex px-2.5 py-1.5 rounded border border-slate-300"
                    >
                        {desktopCollapsed ? "☰" : "☰"}
                    </button>

                    <h1 className="text-base font-medium truncate">DGFT Licenses / Incentives for Importers / Exporters</h1>
                </header>

                <main className="d-block d-md-none mx-auto lg:p-6 flex-1" style={{ width: '98vw' }}>{children}</main>
                <main className="d-none d-md-block p-4 lg:p-6 flex-1">{children}</main>
            </div>
        </div>
    );
}