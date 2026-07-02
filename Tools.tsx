import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Search, ChevronRight } from "lucide-react";
import SEO from "@/components/SEO";
import AdPlaceholder from "@/components/AdPlaceholder";
import { TOOLS, TOOL_CATEGORIES, type ToolCategory } from "@/lib/toolsRegistry";

export default function Tools() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<ToolCategory | "All">("All");

  const filtered = TOOLS.filter((t) => {
    const matchSearch =
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === "All" || t.category === activeCategory;
    return matchSearch && matchCat;
  });

  return (
    <>
      <SEO
        title="All Image Tools — Free Online Image Optimizer Suite"
        description="Browse all 50+ free image tools: compress, resize, convert, crop, rotate, watermark, PDF tools, filters, color tools, and more. No upload required."
        canonical="/tools"
      />

      <div className="min-h-screen pt-24 pb-20">
        {/* Header */}
        <div className="bg-gradient-to-br from-slate-50 via-blue-50/40 to-white dark:from-slate-950 dark:via-blue-950/20 dark:to-slate-900 pb-12 pt-6 mb-10 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground mb-3">
                All <span className="text-primary">Image Tools</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                {TOOLS.length} free tools. No sign-up, no uploads, no limits.
              </p>
            </div>

            {/* Search */}
            <div className="max-w-xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="search"
                placeholder="Search tools..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                data-testid="input-tool-search"
                className="w-full pl-12 pr-4 py-3.5 bg-white dark:bg-slate-900 border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 shadow-sm"
              />
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AdPlaceholder className="mb-8" />

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-8">
            {(["All", ...TOOL_CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                data-testid={`filter-category-${cat}`}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                }`}
              >
                {cat}{cat !== "All" && ` (${TOOLS.filter(t => t.category === cat).length})`}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">
              <Search className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p className="text-lg font-medium">No tools found for "{search}"</p>
              <p className="text-sm mt-2">Try a different search term</p>
            </div>
          ) : (
            <>
              {activeCategory === "All" ? (
                TOOL_CATEGORIES.map((cat) => {
                  const catTools = filtered.filter((t) => t.category === cat);
                  if (catTools.length === 0) return null;
                  return (
                    <section key={cat} className="mb-12">
                      <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                        <span className="w-1 h-6 bg-primary rounded-full inline-block" />
                        {cat}
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                        {catTools.map((tool, i) => {
                          const Icon = tool.icon;
                          return (
                            <motion.div
                              key={tool.slug}
                              initial={{ opacity: 0, y: 12 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: i * 0.03 }}
                            >
                              <Link
                                href={`/tools/${tool.slug}`}
                                className="tool-card flex flex-col gap-2.5 h-full no-underline block"
                                data-testid={`tool-card-${tool.slug}`}
                              >
                                <div className="w-9 h-9 bg-blue-50 dark:bg-blue-950 rounded-lg flex items-center justify-center flex-shrink-0">
                                  <Icon className="w-5 h-5 text-primary" />
                                </div>
                                <div className="flex-1">
                                  <div className="font-semibold text-sm text-foreground leading-tight">{tool.name}</div>
                                  <div className="text-xs text-muted-foreground mt-0.5 leading-tight">{tool.shortDesc}</div>
                                </div>
                                <div className="flex items-center gap-0.5 text-xs text-primary font-medium">
                                  Use <ChevronRight className="w-3 h-3" />
                                </div>
                              </Link>
                            </motion.div>
                          );
                        })}
                      </div>
                    </section>
                  );
                })
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                  {filtered.map((tool, i) => {
                    const Icon = tool.icon;
                    return (
                      <motion.div
                        key={tool.slug}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.03 }}
                      >
                        <Link
                          href={`/tools/${tool.slug}`}
                          className="tool-card flex flex-col gap-2.5 h-full no-underline block"
                          data-testid={`tool-card-${tool.slug}`}
                        >
                          <div className="w-9 h-9 bg-blue-50 dark:bg-blue-950 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Icon className="w-5 h-5 text-primary" />
                          </div>
                          <div className="flex-1">
                            <div className="font-semibold text-sm text-foreground leading-tight">{tool.name}</div>
                            <div className="text-xs text-muted-foreground mt-0.5 leading-tight">{tool.shortDesc}</div>
                          </div>
                          <div className="flex items-center gap-0.5 text-xs text-primary font-medium">
                            Use <ChevronRight className="w-3 h-3" />
                          </div>
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </>
          )}

          <AdPlaceholder className="mt-12" />
        </div>
      </div>
    </>
  );
}
