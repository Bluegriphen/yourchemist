import Link from "next/link";
import { MapPin, Search, ShoppingCart, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";

const NAV_ITEMS = [
  { label: "NHS Care & Support", hasDropdown: true },
  { label: "Everyday Ailments", hasDropdown: true },
  { label: "Lifestyle treatments", hasDropdown: true },
  { label: "Shop", hasDropdown: false },
];

export function Header() {
  return (
    <header className="relative z-30 w-full">
      {/* Top utility bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs text-gray-600">
        <div className="flex items-center gap-4">
          <Link href="/about" className="hover:text-brand-teal">About</Link>
          <span className="text-gray-300">|</span>
          <Link href="/contact" className="hover:text-brand-teal">Contact us</Link>
          <span className="text-gray-300">|</span>
          <Link href="/login" className="hover:text-brand-teal">Account Login</Link>
        </div>

        <Link
          href="/pharmacy-finder"
          className="inline-flex items-center gap-1 font-semibold text-brand-teal hover:text-brand-green"
        >
          <MapPin className="h-3.5 w-3.5" /> Pharmacy Finder
        </Link>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto max-w-7xl px-4">
        <nav className="flex items-center justify-between rounded-full bg-white px-6 py-3 shadow-sm">
          <Link href="/" className="text-xl font-extrabold tracking-tight">
            <span className="text-brand-teal">Your</span>
            <span className="text-brand-green">Chemist</span>
          </Link>

          <ul className="hidden items-center gap-6 lg:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <button className="inline-flex items-center gap-1 text-xs font-semibold text-brand-teal hover:text-brand-green">
                  {item.label}
                  {item.hasDropdown && <ChevronDown className="h-3.5 w-3.5" />}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <button aria-label="Search" className="text-brand-teal hover:text-brand-green">
              <Search className="h-4 w-4" />
            </button>
            <button aria-label="Cart" className="text-brand-teal hover:text-brand-green">
              <ShoppingCart className="h-4 w-4" />
            </button>
            <Button href="/prescriptions" size="sm">
              Order Prescriptions
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}