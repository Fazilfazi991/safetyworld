import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Mail } from "lucide-react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b-4 border-[#FF8C42] shadow-lg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-2 cursor-pointer hover:opacity-90 transition-opacity">
              <img
                src="https://i.ibb.co/TMv9svfY/Gemini-Generated-Image-u252zu252zu252zu.png"
                alt="Safety World Logo"
                className="h-16 w-auto object-contain"
              />
            </a>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/">
              <a className="text-[#1A1A1A] hover:text-[#FF8C42] transition-colors font-medium">
                Home
              </a>
            </Link>
            <Link href="/it-services">
              <a className="text-[#1A1A1A] hover:text-[#FF8C42] transition-colors font-medium">
                IT Services
              </a>
            </Link>
            <Link href="/fire-safety">
              <a className="text-[#1A1A1A] hover:text-[#FF8C42] transition-colors font-medium">
                Fire & Safety
              </a>
            </Link>
          </nav>

          {/* Contact Info - Desktop */}
          <div className="hidden md:flex items-center gap-6">
            <a
              href="tel:+971585714496"
              className="flex items-center gap-2 text-[#1A1A1A] hover:text-[#FF8C42] transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium">+971 58 571 4496</span>
            </a>
            <a
              href="mailto:support@safetyworld.ae"
              className="flex items-center gap-2 text-[#1A1A1A] hover:text-[#FF8C42] transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span className="text-sm font-medium">support@safetyworld.ae</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-[#1A1A1A]" />
            ) : (
              <Menu className="w-6 h-6 text-[#1A1A1A]" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#FF8C42] py-4 space-y-4">
            <Link href="/" onClick={() => setMobileMenuOpen(false)}>
              <a className="block text-[#1A1A1A] hover:text-[#FF8C42] font-medium">
                Home
              </a>
            </Link>
            <Link href="/it-services" onClick={() => setMobileMenuOpen(false)}>
              <a className="block text-[#1A1A1A] hover:text-[#FF8C42] font-medium">
                IT Services
              </a>
            </Link>
            <Link href="/fire-safety" onClick={() => setMobileMenuOpen(false)}>
              <a className="block text-[#1A1A1A] hover:text-[#FF8C42] font-medium">
                Fire & Safety
              </a>
            </Link>
            <div className="pt-4 border-t border-[#FF8C42] space-y-3">
              <a
                href="tel:+971585714496"
                className="flex items-center gap-2 text-[#1A1A1A] hover:text-[#FF8C42]"
              >
                <Phone className="w-4 h-4" />
                <span className="text-sm">+971 58 571 4496</span>
              </a>
              <a
                href="mailto:support@safetyworld.ae"
                className="flex items-center gap-2 text-[#1A1A1A] hover:text-[#FF8C42]"
              >
                <Mail className="w-4 h-4" />
                <span className="text-sm">support@safetyworld.ae</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
