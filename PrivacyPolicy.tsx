import SEO from "@/components/SEO";
import AdPlaceholder from "@/components/AdPlaceholder";

export default function PrivacyPolicy() {
  return (
    <>
      <SEO
        title="Privacy Policy — Image Optimizer Suite"
        description="Privacy Policy for Image Optimizer Suite. Learn how we protect your data and privacy. All image processing is done locally in your browser."
        canonical="/privacy-policy"
      />
      <div className="min-h-screen pt-24 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold text-foreground mb-2 mt-6">Privacy Policy</h1>
          <p className="text-muted-foreground mb-8">Last updated: July 2, 2026</p>
          <AdPlaceholder className="mb-8" />
          <div className="prose prose-slate dark:prose-invert max-w-none space-y-8 text-muted-foreground">
            <section>
              <h2 className="text-xl font-bold text-foreground">1. Introduction</h2>
              <p>Welcome to Image Optimizer Suite ("we," "our," or "us"). We are committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, and protect information when you visit our website at imageoptimizersuite.com (the "Service").</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">2. Information We Do NOT Collect</h2>
              <p>Our core principle is privacy-by-design. <strong className="text-foreground">We do not collect, upload, store, or process your images on our servers.</strong> All image processing is performed locally in your web browser using JavaScript and Canvas API. Your files never leave your device.</p>
              <p>We do not collect:</p>
              <ul>
                <li>Images, photos, or files you upload to any tool</li>
                <li>Processed output files</li>
                <li>Sensitive personal information such as passwords, payment details, or government IDs</li>
                <li>Biometric data or facial recognition data</li>
              </ul>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">3. Information We May Collect</h2>
              <p>We may collect limited, non-personal technical data to improve our service:</p>
              <ul>
                <li><strong className="text-foreground">Usage Data:</strong> Page views, feature usage, and error reports via anonymous analytics (such as Google Analytics). This data is aggregated and cannot identify you personally.</li>
                <li><strong className="text-foreground">Log Data:</strong> Standard web server logs including IP address (anonymized), browser type, operating system, referring URL, and time of access.</li>
                <li><strong className="text-foreground">Cookies:</strong> We use essential cookies for site functionality and optional analytics cookies. See our Cookies Policy for details.</li>
                <li><strong className="text-foreground">Contact Form Data:</strong> If you submit our contact form, we collect your name, email, subject, and message to respond to your inquiry.</li>
              </ul>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">4. How We Use Your Information</h2>
              <p>Any information collected is used solely to:</p>
              <ul>
                <li>Operate and maintain the Service</li>
                <li>Monitor and analyze usage to improve performance and features</li>
                <li>Respond to customer service requests</li>
                <li>Detect and prevent technical issues</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">5. Google AdSense & Advertising</h2>
              <p>We use Google AdSense to display advertisements on our website. Google uses cookies to serve ads based on your prior visits to our website or other websites. You may opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">6. Third-Party Services</h2>
              <p>We may use third-party services such as Google Analytics and Google AdSense. These services have their own privacy policies governing their use of information. We encourage you to review those policies.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">7. Data Security</h2>
              <p>We implement appropriate technical and organizational measures to protect your information. However, because our image tools process files locally in your browser, your image data is inherently protected — it is never transmitted to our servers.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">8. Children's Privacy</h2>
              <p>Our Service is not directed to children under 13. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">9. Your Rights (GDPR)</h2>
              <p>If you are a resident of the European Economic Area (EEA), you have certain data protection rights:</p>
              <ul>
                <li>The right to access, update, or delete information we hold about you</li>
                <li>The right to rectification</li>
                <li>The right to object</li>
                <li>The right to restriction of processing</li>
                <li>The right to data portability</li>
                <li>The right to withdraw consent</li>
              </ul>
              <p>To exercise these rights, please contact us at <a href="mailto:vikasve805286@gmail.com" className="text-primary hover:underline">vikasve805286@gmail.com</a>.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">10. Changes to This Policy</h2>
              <p>We may update this Privacy Policy from time to time. We will notify you of significant changes by updating the "Last updated" date at the top of this page. Continued use of the Service constitutes acceptance of the revised policy.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">11. Contact Us</h2>
              <p>If you have any questions about this Privacy Policy, please contact us at: <a href="mailto:vikasve805286@gmail.com" className="text-primary hover:underline">vikasve805286@gmail.com</a></p>
            </section>
          </div>
          <AdPlaceholder className="mt-10" />
        </div>
      </div>
    </>
  );
}
