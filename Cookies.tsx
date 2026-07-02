import SEO from "@/components/SEO";
import AdPlaceholder from "@/components/AdPlaceholder";

export default function Cookies() {
  return (
    <>
      <SEO
        title="Cookies Policy — Image Optimizer Suite"
        description="Cookies Policy for Image Optimizer Suite. Learn about the minimal cookies we use and how to manage your cookie preferences."
        canonical="/cookies"
      />
      <div className="min-h-screen pt-24 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold text-foreground mb-2 mt-6">Cookies Policy</h1>
          <p className="text-muted-foreground mb-8">Last updated: July 2, 2026</p>
          <AdPlaceholder className="mb-8" />
          <div className="prose prose-slate dark:prose-invert max-w-none space-y-8 text-muted-foreground">
            <section>
              <h2 className="text-xl font-bold text-foreground">What Are Cookies?</h2>
              <p>Cookies are small text files that are placed on your device when you visit a website. They are widely used to make websites work more efficiently, provide a better user experience, and to collect information about how visitors use a site.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">How We Use Cookies</h2>
              <p>Image Optimizer Suite uses a minimal number of cookies. We are committed to your privacy, and our use of cookies reflects that commitment. We use cookies for:</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">Types of Cookies We Use</h2>
              <div className="space-y-4">
                <div className="bg-secondary/50 rounded-xl p-5">
                  <h3 className="font-semibold text-foreground mb-2">Essential Cookies</h3>
                  <p className="text-sm">These cookies are necessary for the website to function properly. They enable core functionality such as dark mode preference storage. The website cannot function properly without these cookies.</p>
                  <p className="text-sm mt-2"><strong className="text-foreground">Examples:</strong> Theme preference (dark/light mode), session identifiers</p>
                </div>
                <div className="bg-secondary/50 rounded-xl p-5">
                  <h3 className="font-semibold text-foreground mb-2">Analytics Cookies</h3>
                  <p className="text-sm">We use Google Analytics to understand how visitors interact with our website. These cookies collect anonymous information about page visits, time spent on pages, and which tools are most popular. All data is aggregated and does not identify individuals.</p>
                  <p className="text-sm mt-2"><strong className="text-foreground">Provider:</strong> Google Analytics | <strong className="text-foreground">Duration:</strong> Up to 2 years</p>
                </div>
                <div className="bg-secondary/50 rounded-xl p-5">
                  <h3 className="font-semibold text-foreground mb-2">Advertising Cookies</h3>
                  <p className="text-sm">We use Google AdSense to display advertisements. Google uses cookies to serve ads based on your prior visits to our website or other websites. You can opt out of personalized advertising at any time.</p>
                  <p className="text-sm mt-2"><strong className="text-foreground">Provider:</strong> Google AdSense | <strong className="text-foreground">Duration:</strong> Up to 13 months</p>
                </div>
              </div>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">Managing Cookies</h2>
              <p>You can control and manage cookies in various ways:</p>
              <ul>
                <li><strong className="text-foreground">Browser Settings:</strong> Most browsers allow you to refuse or delete cookies through their settings menus</li>
                <li><strong className="text-foreground">Google Analytics Opt-out:</strong> Install the <a href="https://tools.google.com/dlpage/gaoptout" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Google Analytics Opt-out Browser Add-on</a></li>
                <li><strong className="text-foreground">Google Ads Settings:</strong> Visit <a href="https://www.google.com/settings/ads" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Google Ads Settings</a> to opt out of personalized ads</li>
                <li><strong className="text-foreground">Your Online Choices:</strong> Visit <a href="https://www.youronlinechoices.eu" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Your Online Choices</a> (EU) for broader opt-out options</li>
              </ul>
              <p>Please note that disabling cookies may affect the functionality of the website, particularly preference storage (such as dark mode settings).</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">Local Storage</h2>
              <p>In addition to cookies, we may use browser localStorage to remember your preferences (such as dark/light mode setting). This data stays on your device and is not transmitted to our servers.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">Changes to This Policy</h2>
              <p>We may update this Cookies Policy periodically. Any changes will be posted on this page with an updated revision date.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">Contact Us</h2>
              <p>If you have questions about our use of cookies, please contact us at: <a href="mailto:vikasve805286@gmail.com" className="text-primary hover:underline">vikasve805286@gmail.com</a></p>
            </section>
          </div>
          <AdPlaceholder className="mt-10" />
        </div>
      </div>
    </>
  );
}
