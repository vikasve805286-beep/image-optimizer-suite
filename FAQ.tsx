import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SEO from "@/components/SEO";
import AdPlaceholder from "@/components/AdPlaceholder";

const faqCategories = [
  {
    category: "General",
    items: [
      { q: "Is Image Optimizer Suite completely free?", a: "Yes, 100% free. All 50+ tools are available to everyone without any subscription, registration, or payment. We are supported by non-intrusive display advertising." },
      { q: "Do I need to create an account to use the tools?", a: "No account is required. You can use any tool immediately without creating an account or providing any personal information." },
      { q: "Are there any file size limits?", a: "There are no hard limits imposed by us. Processing is limited only by your device's available memory (RAM). For best performance, we recommend images under 50MB. Very large images may slow down older devices." },
      { q: "Does Image Optimizer Suite work offline?", a: "Yes! Once you've loaded the website, all image processing tools work offline because all processing happens locally in your browser. There are no server calls needed for image processing." },
      { q: "What browsers are supported?", a: "Image Optimizer Suite works in all modern browsers including Google Chrome, Mozilla Firefox, Apple Safari, and Microsoft Edge. We recommend keeping your browser updated to the latest version for the best experience." },
    ],
  },
  {
    category: "Privacy & Security",
    items: [
      { q: "Are my images uploaded to your servers?", a: "No. This is our most important privacy guarantee. All image processing happens entirely in your web browser using JavaScript and Canvas API. Your files never leave your device and are never transmitted to any server." },
      { q: "Do you store or share my images?", a: "We do not store, analyze, or share your images in any way. Since processing happens client-side, we technically cannot access your images even if we wanted to." },
      { q: "Is it safe to use for sensitive or confidential images?", a: "Yes. Because all processing is done locally in your browser, sensitive images (such as ID documents, medical images, or confidential business materials) remain completely private on your device." },
      { q: "What data do you collect?", a: "We collect anonymous usage analytics (page views, tool usage frequency) to improve our service. We may also collect your contact form data if you reach out to us. We do not collect, store, or process your image files." },
    ],
  },
  {
    category: "Image Compression",
    items: [
      { q: "How much can I compress an image?", a: "Compression ratios vary by image content and format. JPG and WebP images can typically be compressed by 50-90% with minimal visible quality loss. PNG files with large uniform areas compress more than complex photographs." },
      { q: "What is the difference between JPG and WebP compression?", a: "WebP is a modern format developed by Google that provides better compression than JPG at the same quality level. WebP files are typically 25-35% smaller than equivalent JPG files. However, WebP has slightly lower compatibility than JPG in very old software." },
      { q: "Will compression reduce the image dimensions?", a: "No. Our Image Compressor tool only adjusts quality/compression without changing pixel dimensions. Use the Image Resizer tool separately if you also want to change dimensions." },
    ],
  },
  {
    category: "Format Conversion",
    items: [
      { q: "Which image formats can I convert between?", a: "We support JPG, PNG, WebP, BMP, GIF, TIFF, SVG, and ICO. Not all conversions are available between every pair of formats — check each specific tool for supported inputs and outputs." },
      { q: "Will format conversion affect image quality?", a: "Converting to lossless formats (PNG) maintains full quality. Converting to lossy formats (JPG, WebP) may reduce quality slightly depending on the quality setting you choose. Converting from JPG to PNG will not recover quality already lost during JPG compression." },
      { q: "Can I convert SVG to PNG at a specific resolution?", a: "Yes. Our SVG to PNG converter allows you to specify the output width, and the height is calculated proportionally. Higher widths produce higher resolution PNG files." },
    ],
  },
  {
    category: "Advanced Tools",
    items: [
      { q: "How does the Batch Image Compressor work?", a: "Upload multiple image files at once (up to your browser's memory limit), set the compression quality, and click Process. All images are compressed client-side and can be downloaded individually or as a single ZIP archive." },
      { q: "Can I add a watermark to multiple images?", a: "Currently, watermarking is done one image at a time. For batch watermarking, use the Batch Image Compressor with watermark options, or contact us to request a batch watermark feature." },
      { q: "How accurate is the QR Code Generator?", a: "Our QR Code Generator creates fully standards-compliant QR codes. The generated codes work with all QR code scanning apps on smartphones and dedicated hardware scanners." },
      { q: "What passport photo sizes are supported?", a: "The Passport Photo Maker supports US Passport (2×2 inches / 51×51mm), EU/UK Passport (35×45mm), and Indian Passport (35×45mm) standard sizes, with proper cropping and a white background." },
    ],
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-secondary/50 transition-colors"
        data-testid={`faq-item-${q.slice(0, 20).replace(/\s/g, "-").toLowerCase()}`}
        aria-expanded={open}
      >
        <span className="font-medium text-foreground pr-4">{q}</span>
        <ChevronDown className={`w-4 h-4 text-muted-foreground flex-shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 pt-1 text-sm text-muted-foreground leading-relaxed border-t border-border">
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  return (
    <>
      <SEO
        title="FAQ — Image Optimizer Suite"
        description="Frequently asked questions about Image Optimizer Suite. Learn about our free image tools, privacy policy, supported formats, and how image processing works."
        canonical="/faq"
      />
      <div className="min-h-screen pt-24 pb-20">
        <section className="bg-gradient-to-br from-slate-50 via-blue-50/40 to-white dark:from-slate-950 dark:via-blue-950/20 dark:to-slate-900 py-16 mb-12 border-b border-border">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <motion.h1
              className="text-4xl sm:text-5xl font-extrabold text-foreground mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Frequently Asked <span className="text-primary">Questions</span>
            </motion.h1>
            <p className="text-xl text-muted-foreground">Everything you need to know about Image Optimizer Suite.</p>
          </div>
        </section>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AdPlaceholder className="mb-8" />
          {faqCategories.map((cat) => (
            <section key={cat.category} className="mb-10">
              <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-primary rounded-full" />
                {cat.category}
              </h2>
              <div className="space-y-3">
                {cat.items.map((item) => (
                  <FAQItem key={item.q} q={item.q} a={item.a} />
                ))}
              </div>
            </section>
          ))}
          <AdPlaceholder className="mt-6" />
        </div>
      </div>
    </>
  );
}
