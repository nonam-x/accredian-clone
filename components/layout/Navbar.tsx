"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { NAV_ITEMS } from "@/data/landingData";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("Home");
  const [indicatorStyle, setIndicatorStyle] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const navRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<{ [key: string]: HTMLAnchorElement | null }>({});
  const isClickingRef = useRef(false);

  // Recalculate indicator position and width based on active link DOM bounding rects
  const updateIndicator = useCallback(() => {
    const activeEl = itemRefs.current[activeNav];
    const containerEl = navRef.current;

    if (activeEl && containerEl) {
      const containerRect = containerEl.getBoundingClientRect();
      const activeRect = activeEl.getBoundingClientRect();
      setIndicatorStyle({
        left: activeRect.left - containerRect.left,
        width: activeRect.width,
        opacity: 1,
      });
    }
  }, [activeNav]);

  // Update indicator position whenever activeNav changes or after initial frame
  useEffect(() => {
    updateIndicator();
    const rafId = requestAnimationFrame(updateIndicator);
    return () => cancelAnimationFrame(rafId);
  }, [activeNav, updateIndicator]);

  // Handle window resize so indicator stays properly aligned
  useEffect(() => {
    const handleResize = () => {
      updateIndicator();
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [updateIndicator]);

  // Active section detection using IntersectionObserver API & scroll position
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.href.replace("#", ""));
    const sectionElements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    // Initial check for URL hash on page load/refresh
    if (typeof window !== "undefined" && window.location.hash) {
      const currentHash = window.location.hash;
      const matched = NAV_ITEMS.find((item) => item.href === currentHash);
      if (matched) {
        setActiveNav(matched.label);
      }
    }

    const handleScroll = () => {
      if (isClickingRef.current) return;

      // Top of page fallback
      if (window.scrollY < 100) {
        setActiveNav("Home");
        return;
      }

      // Bottom of page fallback
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 50
      ) {
        const lastItem = NAV_ITEMS[NAV_ITEMS.length - 1];
        if (lastItem) setActiveNav(lastItem.label);
        return;
      }
    };

    const observerCallback: IntersectionObserverCallback = (entries) => {
      if (isClickingRef.current) return;

      const visibleEntries = entries.filter((entry) => entry.isIntersecting);
      if (visibleEntries.length > 0) {
        // Pick section closest to header top offset (80px sticky navbar)
        const bestEntry = visibleEntries.reduce((prev, curr) => {
          const prevDist = Math.abs(prev.boundingClientRect.top - 80);
          const currDist = Math.abs(curr.boundingClientRect.top - 80);
          return currDist < prevDist ? curr : prev;
        });

        const matchedItem = NAV_ITEMS.find(
          (item) => item.href.replace("#", "") === bestEntry.target.id
        );
        if (matchedItem) {
          setActiveNav(matchedItem.label);
        }
      }
    };

    const observer = new IntersectionObserver(observerCallback, {
      root: null,
      rootMargin: "-80px 0px -40% 0px",
      threshold: [0, 0.25, 0.5, 0.75, 1],
    });

    sectionElements.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleNavClick = (label: string) => {
    setActiveNav(label);
    isClickingRef.current = true;
    setTimeout(() => {
      isClickingRef.current = false;
    }, 800);
  };

  return (
    <header className="sticky top-0 z-50 h-[80px] w-full bg-white shadow-md px-4 sm:px-8 md:px-12 xl:px-[76px] transition-all">
      <div className="h-full flex items-center justify-between">
        {/* Brand Logo */}
        <Logo showBadge={false} />

        {/* Desktop Navigation Links */}
        <nav
          ref={navRef}
          className="relative hidden md:flex items-center gap-7 lg:gap-8 py-2"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.label;
            return (
              <Link
                key={item.label}
                ref={(el) => {
                  itemRefs.current[item.label] = el;
                }}
                href={item.href}
                onClick={() => handleNavClick(item.label)}
                className={`relative text-sm transition-colors duration-150 py-1 ${
                  isActive
                    ? "font-semibold text-[#1A73E8]"
                    : "font-medium text-gray-800 hover:text-[#1A73E8]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          {/* Animated Horizontal Active Underline Indicator */}
          <span
            className="absolute bottom-0 h-[2px] bg-[#1A73E8] transition-all duration-300 ease-in-out pointer-events-none"
            style={{
              left: `${indicatorStyle.left}px`,
              width: `${indicatorStyle.width}px`,
              opacity: indicatorStyle.opacity,
            }}
          />
        </nav>

        {/* Mobile Hamburger Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[72px] bg-white border-b border-gray-200 shadow-xl px-6 py-6 transition-all">
          <div className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => {
                  handleNavClick(item.label);
                  setMobileMenuOpen(false);
                }}
                className={`text-base py-2 border-b border-gray-50 ${
                  activeNav === item.label
                    ? "font-bold text-[#1A73E8]"
                    : "font-medium text-gray-800 hover:text-[#1A73E8]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

