import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  Zap, Shield, Cpu, Download, Layers, Archive,
  ChevronRight, Star, CheckCircle, ArrowRight
} from "lucide-react";
import SEO from "@/components/SEO";
import AdPlaceholder from "@/components/AdPlaceholder";
import { TOOLS, POPULAR_TOOLS, getToolBySlug } from "@/lib/toolsRegistry";

const stats = [
  { label: "Free Tools", value: "50+" },
  { label: "100% Free", value: "Always" },
  { label: "No Upload", value: "Required" },
  { label: "Privacy", value: "First" },
];

const features = [
  { icon: Layers, title: "Drag & Drop Upload", desc: "Simply drag files onto the tool — or click to browse. Multiple files supported." },
  { icon: Archive, title: "Batch Processing", desc: "Process dozens of images at once and download them all as a single ZIP file." },
  { icon: Cpu, title: "100% Client-Side", desc: "All processing runs in your browser. Your images never leave your device." },
  { icon: Shield, title: "Privacy First", desc: "No accounts, no servers, no tracking. Your work stays yours." },
  { icon: Download, title: "Instant Download", desc: "Download processed images immediately with one click or as a ZIP bundle." },
  { icon: Zap, title: "Blazing Fast", desc: "Powered by your device's CPU — no waiting for server uploads or queues." },
];

const whyUs = [
  {
    title: "No Registration Required",
    points: ["Start using any tool instantly", "No email signup", "No credit card", "No account needed"],
  },
  {
    title: "Complete Privacy",
    points: ["Files never leave your browser", "No server-side storage", "GDPR-friendly by design", "Zero data collection"],
  },
  {
    title: "Professional Quality",
    points: ["50+ specialized tools", "High-quality output", "Multiple format support", "Batch operations"],
  },
];

const testimonials = [
  {
    name: "Sarah M.",
    role: "Graphic Designer",
    text: "Image Optimizer Suite is my go-to daily tool. The batch compressor alone saves me hours every week. Fast, clean, and private.",
    rating: 5,
  },
  {
    name: "James T.",
    role: "Web Developer",
    text: "Finally an image tool that actually respects privacy. The format converters work perfectly and the output quality is excellent.",
    rating: 5,
  },
  {
    name: "Priya K.",
    role: "Content Creator",
    text: "The watermark tool and passport photo maker are incredibly useful. This is the only image suite I recommend to my clients.",
    rating: 5,
  },
];

const faqs = [
  { q: "Is Image Optimizer Suite really free?", a: "Yes, completely free. All 50+ tools are available with no subscription, no hidden fees, and no registration required." },
  { q: "Are my images uploaded to a server?", a: "No. All image processing happens entirely in your browser using Canvas API and JavaScript. Your files never leave your device." },
  { q: "What image formats are supported?", a: "We support JPG, PNG, WebP, GIF, BMP, TIFF, SVG, ICO, and PDF. Support varies by tool." },
  { q: "Is there a file size limit?", a: "There is no hard limit — processing is limited only by your device's RAM. We recommend files under 50MB for best performance." },
  { q: "Can I use this tool offline?", a: "Yes! Once the page is loaded, all tools work offline since all processing happens client-side." },
  { q: "Do you have batch processing?", a: "Yes. The Batch Image Compressor tool supports multiple file uploads and downloads results as a ZIP archive." },
  { q: "Will image quality be affected?", a: "Only if you choose to reduce quality. Tools like format converters maintain original quality unless you explicitly adjust a quality slider." },
  { q: "Can I use this on mobile?", a: "Absolutely. The site is fully responsive and all tools work on mobile browsers including Chrome and Safari on iOS and Android." },
];

export default function Home() {
  const popularToolObjects = POPULAR_TOOLS.map(getToolBySlug).filter(Boolean);

  return (
    <>
      <SEO
        title="Image Optimizer Suite — Free Online Image Tools"
        description="50+ free online image tools: compress, resize, convert, crop, rotate, add watermarks, create PDFs, and more. 100% browser-based — your images never leave your device."
        canonical="/"
      />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-white dark:from-slate-950 dark:via-blue-950/20 dark:to-slate-900">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-blue-200/30 dark:bg-blue-900/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-40 w-[500px] h-[500px] bg-indigo-200/20 dark:bg-indigo-900/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-950 text-primary border border-blue-200 dark:border-blue-800 text-sm font-medium px-4 py-1.5 rounded-full mb-8">
              <Zap className="w-3.5 h-3.5" />
              50+ Free Image Tools — No Registration Required
            </span>
          </motion.div>

          <motion.h1
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-foreground leading-tight mb-6"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            Optimize, Convert &
            <span className="text-primary block">Edit Images Free</span>
          </motion.h1>

          <motion.p
            className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
          >
            Professional-grade image tools that run entirely in your browser.
            No uploads. No accounts. No compromises on privacy.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
          >
            <Link
              href="/tools"
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold px-8 py-4 rounded-xl text-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 no-underline"
              data-testid="hero-cta-tools"
            >
              Explore All Tools
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/tools/image-compressor"
              className="inline-flex items-center justify-center gap-2 bg-white dark:bg-slate-800 text-foreground font-semibold px-8 py-4 rounded-xl text-lg border border-border hover:bg-secondary transition-all hover:-translate-y-0.5 no-underline"
              data-testid="hero-cta-compress"
            >
              Compress Image Free
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
          >
            {stats.map((stat) => (
              <div key={stat.label} className="glass rounded-2xl p-4 text-center">
                <div className="text-2xl font-extrabold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Ad */}
      <div className="max-w-5xl mx-auto px-4 py-6">
        <AdPlaceholder size="leaderboard" />
      </div>

      {/* Popular Tools */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Popular Tools</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Start with our most-used tools. Every tool works instantly — no sign-up required.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {popularToolObjects.map((tool, i) => {
              if (!tool) return null;
              const Icon = tool.icon;
              return (
                <motion.div
                  key={tool.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={`/tools/${tool.slug}`}
                    className="tool-card group flex flex-col gap-3 no-underline block"
                    data-testid={`tool-card-${tool.slug}`}
                  >
                    <div className="w-10 h-10 bg-blue-50 dark:bg-blue-950 rounded-lg flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm text-foreground">{tool.name}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">{tool.shortDesc}</p>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-primary font-medium mt-auto">
                      Use Free <ChevronRight className="w-3 h-3" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/tools"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
              data-testid="link-all-tools"
            >
              View all {TOOLS.length} tools <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Everything You Need</h2>
            <p className="text-muted-foreground text-lg">Powerful features built for professionals and everyday users alike.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  className="bg-white dark:bg-slate-900 border border-border rounded-2xl p-6 hover:shadow-md transition-all hover:-translate-y-0.5"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                >
                  <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Why Choose Image Optimizer Suite?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyUs.map((item, i) => (
              <motion.div
                key={item.title}
                className="bg-gradient-to-br from-blue-50/50 to-indigo-50/30 dark:from-blue-950/30 dark:to-indigo-950/20 border border-blue-100 dark:border-blue-900 rounded-2xl p-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <h3 className="font-bold text-xl text-foreground mb-6">{item.title}</h3>
                <ul className="space-y-3">
                  {item.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Loved by Creators Worldwide</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                className="bg-white dark:bg-slate-900 border border-border rounded-2xl p-6 shadow-sm"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">"{t.text}"</p>
                <div>
                  <div className="font-semibold text-sm text-foreground">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.details
                key={i}
                className="bg-slate-50 dark:bg-slate-950 border border-border rounded-xl group"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
              >
                <summary className="flex items-center justify-between px-6 py-4 cursor-pointer font-medium text-foreground list-none">
                  {faq.q}
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-open:rotate-90 transition-transform flex-shrink-0 ml-4" />
                </summary>
                <div className="px-6 pb-4 text-sm text-muted-foreground leading-relaxed">{faq.a}</div>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Start optimizing your images for free today
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            No registration. No payment. No upload. Just powerful tools right in your browser.
          </p>
          <Link
            href="/tools"
            className="inline-flex items-center gap-2 bg-white text-blue-700 font-bold px-8 py-4 rounded-xl text-lg hover:bg-blue-50 transition-all shadow-xl hover:-translate-y-0.5 no-underline"
            data-testid="cta-banner-tools"
          >
            Explore All 50+ Tools <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Bottom Ad */}
      <div className="max-w-5xl mx-auto px-4 py-6">
        <AdPlaceholder size="leaderboard" />
      </div>
    </>
  );
}
