import { Link } from "wouter";
import { Zap, Mail } from "lucide-react";

const popularTools = [
  { name: "Image Compressor", slug: "image-compressor" },
  { name: "Image Resizer", slug: "image-resizer" },
  { name: "JPG to PNG", slug: "jpg-to-png" },
  { name: "PNG to JPG", slug: "png-to-jpg" },
  { name: "Crop Image", slug: "crop-image" },
  { name: "Watermark Image", slug: "watermark-image" },
  { name: "Image to PDF", slug: "image-to-pdf" },
  { name: "QR Code Generator", slug: "qr-code-generator" },
];

const quickLinks = [
  { name: "All Tools", href: "/tools" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
  { name: "FAQ", href: "/faq" },
  { name: "Sitemap", href: "/sitemap" },
];

const legalLinks = [
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Terms & Conditions", href: "/terms" },
  { name: "Disclaimer", href: "/disclaimer" },
  { name: "Cookies Policy", href: "/cookies" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-slate-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4 group no-underline">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-white text-lg">
                Image Optimizer <span className="text-blue-400">Suite</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              Free, fast, and privacy-first image tools. All processing happens in your browser — no uploads, no tracking.
            </p>
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <Mail className="w-4 h-4 flex-shrink-0" />
              <a
                href="mailto:vikasve805286@gmail.com"
                className="hover:text-blue-400 transition-colors"
                data-testid="link-footer-email"
              >
                vikasve805286@gmail.com
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-blue-400 transition-colors no-underline"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Tools */}
          <div>
            <h3 className="font-semibold text-white mb-4">Popular Tools</h3>
            <ul className="space-y-2">
              {popularTools.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    href={`/tools/${tool.slug}`}
                    className="text-sm text-slate-400 hover:text-blue-400 transition-colors no-underline"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-white mb-4">Legal</h3>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-blue-400 transition-colors no-underline"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} Image Optimizer Suite. All rights reserved.
          </p>
          <p className="text-sm text-slate-500">
            All processing happens locally in your browser. Your images never leave your device.
          </p>
        </div>
      </div>
    </footer>
  );
}
