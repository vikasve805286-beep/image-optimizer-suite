import { Link } from "wouter";
import { TOOLS, TOOL_CATEGORIES } from "@/lib/toolsRegistry";
import SEO from "@/components/SEO";
import AdPlaceholder from "@/components/AdPlaceholder";

const mainPages = [
  { name: "Home", href: "/" },
  { name: "All Tools", href: "/tools" },
  { name: "About Us", href: "/about" },
  { name: "Contact Us", href: "/contact" },
  { name: "FAQ", href: "/faq" },
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Terms & Conditions", href: "/terms" },
  { name: "Disclaimer", href: "/disclaimer" },
  { name: "Cookies Policy", href: "/cookies" },
];

export default function Sitemap() {
  return (
    <>
      <SEO
        title="Sitemap — Image Optimizer Suite"
        description="Complete sitemap for Image Optimizer Suite. Find all pages and tools available on our free image processing platform."
        canonical="/sitemap"
        noindex={true}
      />
      <div className="min-h-screen pt-24 pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold text-foreground mb-2 mt-6">Sitemap</h1>
          <p className="text-muted-foreground mb-8">Complete list of all pages and tools on Image Optimizer Suite.</p>
          <AdPlaceholder className="mb-8" />

          <section className="mb-10">
            <h2 className="text-xl font-bold text-foreground mb-4">Main Pages</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
              {mainPages.map((p) => (
                <Link
                  key={p.href}
                  href={p.href}
                  className="flex items-center gap-2 px-4 py-2.5 bg-secondary/50 hover:bg-secondary rounded-lg text-sm font-medium text-foreground hover:text-primary transition-colors no-underline"
                >
                  {p.name}
                </Link>
              ))}
            </div>
          </section>

          {TOOL_CATEGORIES.map((cat) => {
            const catTools = TOOLS.filter((t) => t.category === cat);
            return (
              <section key={cat} className="mb-8">
                <h2 className="text-xl font-bold text-foreground mb-4">{cat}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                  {catTools.map((tool) => (
                    <Link
                      key={tool.slug}
                      href={`/tools/${tool.slug}`}
                      className="flex items-center gap-2 px-4 py-2.5 bg-secondary/50 hover:bg-secondary rounded-lg text-sm font-medium text-foreground hover:text-primary transition-colors no-underline"
                    >
                      {tool.name}
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
          <AdPlaceholder className="mt-6" />
        </div>
      </div>
    </>
  );
}
