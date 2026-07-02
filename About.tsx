import { motion } from "framer-motion";
import { Shield, Zap, Target, Eye, CheckCircle } from "lucide-react";
import SEO from "@/components/SEO";
import AdPlaceholder from "@/components/AdPlaceholder";

const values = [
  { icon: Shield, title: "Privacy First", desc: "All image processing happens locally in your browser. No data is sent to any server. Your images are 100% private." },
  { icon: Zap, title: "Speed & Performance", desc: "Direct browser processing means instant results — no upload wait times, no server queues." },
  { icon: Target, title: "Precision & Quality", desc: "Every tool is engineered to produce high-quality output that professionals can rely on." },
  { icon: Eye, title: "Transparency", desc: "We are honest about what we do and don't do. Open source technologies, no hidden tracking." },
];

export default function About() {
  return (
    <>
      <SEO
        title="About Us — Image Optimizer Suite"
        description="Learn about Image Optimizer Suite — a free, privacy-first platform with 50+ online image tools for everyone. Our mission is to provide fast, secure, free image tools."
        canonical="/about"
      />
      <div className="min-h-screen pt-24 pb-20">
        {/* Hero */}
        <section className="bg-gradient-to-br from-slate-50 via-blue-50/40 to-white dark:from-slate-950 dark:via-blue-950/20 dark:to-slate-900 py-16 mb-12 border-b border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1
              className="text-4xl sm:text-5xl font-extrabold text-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              About <span className="text-primary">Image Optimizer Suite</span>
            </motion.h1>
            <motion.p
              className="text-xl text-muted-foreground leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              A free, fast, and privacy-first platform providing professional-grade image optimization tools to everyone — for free, forever.
            </motion.p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AdPlaceholder className="mb-10" />

          {/* Who We Are */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-6">Who We Are</h2>
            <div className="prose prose-slate dark:prose-invert max-w-none">
              <p className="text-muted-foreground leading-relaxed mb-4">
                Image Optimizer Suite is a comprehensive, free online image processing platform that provides over 50 specialized tools for image compression, resizing, format conversion, PDF utilities, and other image-related operations.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We believe that powerful image tools should be accessible to everyone — designers, developers, content creators, students, and everyday users — without subscriptions, registration requirements, or privacy compromises.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                What sets us apart is our commitment to client-side processing. Unlike many other online tools, all image processing on Image Optimizer Suite happens directly in your browser using cutting-edge web technologies. Your images are never uploaded to our servers — in fact, we don't have image servers. Everything runs on your device.
              </p>
            </div>
          </section>

          {/* Mission & Vision */}
          <section className="mb-16 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50/50 dark:from-blue-950/30 dark:to-indigo-950/20 border border-blue-100 dark:border-blue-900 rounded-2xl p-8">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To provide fast, secure, free, and high-quality online image tools for everyone — from professional designers to everyday users — without barriers, costs, or privacy concerns.
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50/50 dark:from-purple-950/30 dark:to-pink-950/20 border border-purple-100 dark:border-purple-900 rounded-2xl p-8">
              <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center mb-4">
                <Eye className="w-6 h-6 text-purple-500" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To become one of the best and most trusted free online image optimization platforms — a go-to resource that professionals recommend and everyday users rely on daily.
              </p>
            </div>
          </section>

          {/* What We Offer */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-6">What We Offer</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "Image compression with quality control",
                "50+ specialized image tools",
                "Format conversion (JPG, PNG, WebP, GIF, BMP, ICO, SVG)",
                "Image editing (crop, rotate, flip, resize)",
                "Filters and effects (blur, sharpen, grayscale, sepia)",
                "Color adjustment tools",
                "PDF creation and conversion",
                "Watermarking and text overlay",
                "Batch processing with ZIP download",
                "QR code and barcode generation",
                "Image metadata viewing and removal",
                "100% client-side, private processing",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 bg-secondary/50 rounded-xl px-4 py-3">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Our Values */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-6">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {values.map((v, i) => {
                const Icon = v.icon;
                return (
                  <motion.div
                    key={v.title}
                    className="bg-card border border-card-border rounded-xl p-6 hover:shadow-md transition-all"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <div className="w-10 h-10 bg-blue-50 dark:bg-blue-950 rounded-lg flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{v.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </section>

          {/* Privacy Statement */}
          <section className="mb-16">
            <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900 rounded-2xl p-8">
              <div className="flex items-start gap-4">
                <Shield className="w-8 h-8 text-green-600 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Your Privacy is Sacred</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    All image processing on Image Optimizer Suite happens securely and locally in your browser. We do not upload, store, share, or analyze your images. Users' privacy is our top priority, and it is built into the architecture of our platform — not an afterthought.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mt-3">
                    We do not require any registration or personal information to use our tools. We may use minimal analytics (page views, not image content) to improve our service, but we never track or store your files.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <AdPlaceholder />
        </div>
      </div>
    </>
  );
}
