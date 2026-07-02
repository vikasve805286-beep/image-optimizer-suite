import { Link } from "wouter";
import { Home, Search } from "lucide-react";
import SEO from "@/components/SEO";

export default function NotFound() {
  return (
    <>
      <SEO title="404 — Page Not Found" description="The page you're looking for doesn't exist." noindex />
      <div className="min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="text-center max-w-lg">
          <div className="text-[120px] font-extrabold text-primary/20 leading-none mb-4 select-none">404</div>
          <h1 className="text-3xl font-bold text-foreground mb-3">Page Not Found</h1>
          <p className="text-muted-foreground mb-8">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-xl hover:bg-primary/90 transition-colors no-underline"
              data-testid="button-go-home"
            >
              <Home className="w-4 h-4" />
              Go Home
            </Link>
            <Link
              href="/tools"
              className="inline-flex items-center justify-center gap-2 bg-secondary text-foreground font-semibold px-6 py-3 rounded-xl hover:bg-secondary/80 transition-colors no-underline"
              data-testid="button-browse-tools"
            >
              <Search className="w-4 h-4" />
              Browse Tools
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
