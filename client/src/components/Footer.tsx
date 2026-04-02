import { Link } from "wouter";
import { Facebook, Instagram, Linkedin, Twitter, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-gray-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <img
              src="https://i.ibb.co/TMv9svfY/Gemini-Generated-Image-u252zu252zu252zu.png"
              alt="Safety World Logo"
              className="h-14 w-auto object-contain mb-4"
            />
            <p className="text-sm mb-4">
              Your complete technology and safety partner in Dubai, providing premium IT services and comprehensive Fire & Safety solutions.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-[#FF8C42] transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-[#FF8C42] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-[#FF8C42] transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-[#FF8C42] transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* IT Services Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-[#FF8C42]">IT Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/it-services">
                  <a className="hover:text-[#FF8C42] transition-colors">
                    Remote IT Support
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/it-services">
                  <a className="hover:text-[#FF8C42] transition-colors">
                    Onsite IT Support
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/it-services">
                  <a className="hover:text-[#FF8C42] transition-colors">
                    IT Managed Services
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/it-services">
                  <a className="hover:text-[#FF8C42] transition-colors">
                    Cyber Security
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/it-services">
                  <a className="hover:text-[#FF8C42] transition-colors">
                    Cloud Services
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Fire & Safety Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-[#FF8C42]">Fire & Safety</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/fire-safety">
                  <a className="hover:text-[#FF8C42] transition-colors">
                    Low Current Systems
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/fire-safety">
                  <a className="hover:text-[#FF8C42] transition-colors">
                    Fire Protection
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/fire-safety">
                  <a className="hover:text-[#FF8C42] transition-colors">
                    Electrical Works
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/fire-safety">
                  <a className="hover:text-[#FF8C42] transition-colors">
                    Plumbing Works
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/fire-safety">
                  <a className="hover:text-[#FF8C42] transition-colors">
                    Building Contracting
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-[#FF8C42]">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 flex-shrink-0 mt-1 text-[#FF8C42]" />
                <a href="tel:+971585714496" className="hover:text-[#FF8C42] transition-colors">
                  +971 58 571 4496
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 flex-shrink-0 mt-1 text-[#FF8C42]" />
                <a href="mailto:support@safetyworld.ae" className="hover:text-[#FF8C42] transition-colors">
                  support@safetyworld.ae
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-1 text-[#FF8C42]" />
                <span>
                  Level 38, Media One Tower<br />
                  Dubai Media City<br />
                  PO BOX 454845
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#4A4A4A] pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p>&copy; 2026 Safety World. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-[#FF8C42] transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-[#FF8C42] transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-[#FF8C42] transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
