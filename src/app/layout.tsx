"use client";

import "./globals.css";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

import {
  HomeIcon,
  HeartIcon,
  BuildingOffice2Icon,
  UserCircleIcon,
  Bars3Icon,
  XMarkIcon,
  BriefcaseIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon,
  UserPlusIcon,
  ChatBubbleBottomCenterTextIcon,
  Squares2X2Icon,
  InformationCircleIcon,
} from "@heroicons/react/24/outline";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserOpen, setIsUserOpen] = useState(false);
  const pathname = usePathname();
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Close user dropdown on outside click
  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!userMenuRef.current) return;
      if (!userMenuRef.current.contains(e.target as Node)) setIsUserOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    const body = document.body;
    if (isMobileMenuOpen) {
      body.style.overflow = "hidden";
    } else {
      body.style.overflow = "";
    }
    return () => {
      body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const isHome = pathname === "/";

  const linkBase =
    "px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 flex items-center";
  const linkNeutral =
    "text-gray-700 hover:text-teal-700 hover:bg-teal-50";
  const linkActive =
    "text-teal-700 bg-teal-50 ring-1 ring-teal-200";

  const navLink = (href: string, label: React.ReactNode) => (
    <Link
      href={href}
      className={`${linkBase} ${pathname.startsWith(href) ? linkActive : linkNeutral}`}
    >
      {label}
    </Link>
  );

  return (
    <html lang="en">
      <head>
        <title>Dwellify - Find Your Perfect Rental Home</title>
        <meta
          name="description"
          content="Discover thousands of verified houses, apartments, and commercial spaces. Your dream rental is just a search away."
        />
        {/* Mobile viewport for correct phone rendering */}
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
      </head>

      {/* ======== LIGHT BACKDROP ======== */}
      <body className="relative min-h-screen bg-gray-50 text-gray-900 overflow-x-hidden pb-[env(safe-area-inset-bottom)]">
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 -z-20 overflow-x-clip"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-50 to-gray-100" />
        </div>

        {/* ======== HEADER (light) ======== */}
        <header className="sticky top-0 z-50 [padding-top:env(safe-area-inset-top)]">
          <nav
            className="w-full px-3 sm:px-4 lg:px-6"
            aria-label="Main Navigation"
          >
            <div className="relative mt-2 mb-2 rounded-none sm:rounded-2xl border border-gray-200 bg-gradient-to-r from-violet-50 to-white shadow-md">
              <div className="flex justify-between items-center h-16 px-2 sm:px-3">
                {/* Brand */}
                <Link
                  href="/"
                  className="flex items-center space-x-2 text-lg sm:text-xl font-semibold text-gray-900 hover:text-teal-700"
                >
                  <div className="w-9 h-9 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-xl grid place-items-center shadow-sm">
                    <HomeIcon className="w-5 h-5 text-white" />
                  </div>
                  <span className="hidden sm:inline">Dwellify</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-1">
                  {navLink(
                    "/listings",
                    <>
                      <BuildingOffice2Icon className="w-5 h-5 mr-1 flex-shrink-0" />
                      Browse
                    </>
                  )}
                  {navLink(
                    "/favorites",
                    <>
                      <HeartIcon className="w-5 h-5 mr-1 flex-shrink-0" />
                      Favorites
                    </>
                  )}
                  {navLink(
                    "/dashboard/owner",
                    <>
                      <BriefcaseIcon className="w-5 h-5 mr-1 flex-shrink-0" />
                      List Property
                    </>
                  )}
                  {navLink(
                    "/about",
                    <>
                      <InformationCircleIcon className="w-5 h-5 mr-1 flex-shrink-0" />
                      About
                    </>
                  )}

                  {/* User dropdown */}
                  <div className="relative ml-2" ref={userMenuRef}>
                    <button
                      onClick={() => setIsUserOpen((s) => !s)}
                      className="flex items-center text-sm text-gray-700 hover:text-teal-700 rounded-full focus:outline-none focus:ring-2 focus:ring-teal-200"
                      aria-haspopup="true"
                      aria-expanded={isUserOpen}
                    >
                      <span className="sr-only">Open user menu</span>
                      <div className="w-9 h-9 bg-gray-100 border border-gray-200 rounded-full grid place-items-center text-teal-700 shadow-sm">
                        <UserCircleIcon className="w-5 h-5" />
                      </div>
                    </button>

                    {/* Dropdown (light) */}
                    <div
                      className={`absolute right-0 mt-2 w-56 rounded-xl border border-gray-200 bg-white shadow-xl overflow-hidden transition-all duration-200 ${
                         isUserOpen
                           ? "opacity-100 visible translate-y-0"
                           : "opacity-0 invisible -translate-y-1"
                       }`}
                      role="menu"
                    >
                      <Link
                        href="/dashboard"
                        className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50"
                        role="menuitem"
                        onClick={() => setIsUserOpen(false)}
                      >
                        <Squares2X2Icon className="w-4 h-4 mr-3" /> Home
                      </Link>
                      <Link
                        href="/messages"
                        className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50"
                        role="menuitem"
                        onClick={() => setIsUserOpen(false)}
                      >
                        <ChatBubbleBottomCenterTextIcon className="w-4 h-4 mr-3" /> Messages
                      </Link>
                      <Link
                        href="/settings"
                        className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50"
                        role="menuitem"
                        onClick={() => setIsUserOpen(false)}
                      >
                        <Cog6ToothIcon className="w-4 h-4 mr-3" /> Settings
                      </Link>
                      <div className="border-t border-gray-200 my-1" />
                      <Link
                        href="/auth/login"
                        className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50"
                        role="menuitem"
                        onClick={() => setIsUserOpen(false)}
                      >
                        <ArrowRightOnRectangleIcon className="w-4 h-4 mr-3" /> Sign In
                      </Link>
                      <Link
                        href="/auth/register"
                        className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50"
                        role="menuitem"
                        onClick={() => setIsUserOpen(false)}
                      >
                        <UserPlusIcon className="w-4 h-4 mr-3" /> Create Account
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Mobile controls */}
                <div className="md:hidden flex items-center gap-2">
                  <Link
                    href="/favorites"
                    className="p-2 text-gray-700 hover:text-teal-700 rounded-md"
                    aria-label="View Favorites"
                  >
                    <HeartIcon className="w-6 h-6" />
                  </Link>
                  <button
                    onClick={() => {
                      setIsUserOpen(false);
                      setIsMobileMenuOpen((s) => !s);
                    }}
                    className="text-gray-700 hover:text-teal-700 p-2 rounded-md"
                    aria-controls="mobile-menu"
                    aria-expanded={isMobileMenuOpen}
                    aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                  >
                    {isMobileMenuOpen ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
                  </button>
                </div>
              </div>

              {/* Mobile drawer (light) */}
              <div
                id="mobile-menu"
                className={`md:hidden absolute left-0 right-0 top-[calc(4rem+env(safe-area-inset-top))] z-50 px-2 pb-3 transition-all duration-200 origin-top ${
                  isMobileMenuOpen
                    ? "opacity-100 scale-y-100"
                    : "opacity-0 scale-y-95 pointer-events-none"
                }`}
                role="dialog"
                aria-modal="true"
                aria-hidden={!isMobileMenuOpen}
              >
                <div className="rounded-xl border border-gray-200 bg-white shadow-xl py-2 max-h-[calc(100dvh-5rem)] overflow-y-auto">
                  <Link
                    href="/listings"
                    className={`${linkBase} text-gray-700 hover:bg-gray-50`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <BuildingOffice2Icon className="w-5 h-5 mr-3 flex-shrink-0" />
                    Browse Listings
                  </Link>
                  <Link
                    href="/dashboard/owner"
                    className={`${linkBase} text-gray-700 hover:bg-gray-50`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <BriefcaseIcon className="w-5 h-5 mr-3 flex-shrink-0" />
                    List Property
                  </Link>
                  <Link
                    href="/about"
                    className={`${linkBase} text-gray-700 hover:bg-gray-50`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <InformationCircleIcon className="w-5 h-5 mr-3 flex-shrink-0" />
                    About
                  </Link>

                  <div className="mt-2 border-t border-gray-200 pt-2">
                    <Link
                      href="/auth/login"
                      className="block px-3 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Sign In
                    </Link>
                    <Link
                      href="/auth/register"
                      className="block mx-2 bg-gradient-to-r from-teal-500 to-emerald-500 text-white hover:from-teal-600 hover:to-emerald-600 px-3 py-3 rounded-md text-base font-medium text-center mt-2"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Create Account
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </nav>
          {/* Dim overlay behind mobile drawer */}
          {isMobileMenuOpen && (
            <div className="md:hidden fixed inset-0 z-40 bg-black/20" aria-hidden onClick={() => setIsMobileMenuOpen(false)} />
          )}
        </header>

        {/* ======== PAGE CONTENT (light) ======== */}
        <main className="flex-grow">
          <div className="w-full">
            <div className="rounded-none border-x-0 border-t-0 border-b border-gray-200 bg-white">
              {children}
            </div>
          </div>
        </main>

      </body>
    </html>
  );
}
