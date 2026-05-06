import Image from "next/image";
import Link from "next/link";
import { Mail, Globe, MessageCircle, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="bg-white border-t border-gray-100 pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Column 1: Logo & Description */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="relative w-10 h-10 transition-transform group-hover:scale-105">
                <Image
                  src="/logo.png"
                  alt="SkaiMitra Logo Mark"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-2xl font-extrabold text-[#0B3B6E] tracking-tight">
                SkaiMitra
              </span>
            </Link>
            <p className="text-text-dark/70 text-sm leading-relaxed">
              Empowering schools with AI-driven digital learning, seamless classroom management, and actionable academic insights.
            </p>
            <div className="flex items-center gap-4">
              {[Mail, Globe, MessageCircle, Phone].map((Icon, idx) => (
                <Link key={idx} href="#" className="w-8 h-8 rounded-full bg-light-gray flex items-center justify-center text-text-dark/60 hover:bg-primary-blue hover:text-white transition-colors">
                  <Icon className="w-4 h-4" />
                </Link>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-bold text-text-dark mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {["Home", "About Us", "Features", "Pricing", "Careers"].map((link, idx) => (
                <li key={idx}>
                  <Link href="#" className="text-text-dark/70 hover:text-primary-blue text-sm transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Platform Links */}
          <div>
            <h4 className="font-bold text-text-dark mb-6">Platform</h4>
            <ul className="space-y-4">
              {["For Administrators", "For Teachers", "For Students", "For Parents", "Security"].map((link, idx) => (
                <li key={idx}>
                  <Link href="#" className="text-text-dark/70 hover:text-primary-blue text-sm transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div>
            <h4 className="font-bold text-text-dark mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm text-text-dark/70">
              <li>support@advaitecs.com</li>
              <li>+91 96039 92299</li>
              <li>Nidamanuru Poranki Main Road,Vijayawada,521104,Andhra Pradesh, India </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-text-dark/60 text-sm">
            © 2026 SkaiMitra. All Rights Reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-text-dark/60 hover:text-primary-blue text-sm">Privacy Policy</Link>
            <Link href="#" className="text-text-dark/60 hover:text-primary-blue text-sm">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
