import SEO from "@/components/SEO";
import AdPlaceholder from "@/components/AdPlaceholder";

export default function Terms() {
  return (
    <>
      <SEO
        title="Terms & Conditions — Image Optimizer Suite"
        description="Terms and Conditions for Image Optimizer Suite. Read about your rights and responsibilities when using our free image optimization tools."
        canonical="/terms"
      />
      <div className="min-h-screen pt-24 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold text-foreground mb-2 mt-6">Terms & Conditions</h1>
          <p className="text-muted-foreground mb-8">Last updated: July 2, 2026</p>
          <AdPlaceholder className="mb-8" />
          <div className="prose prose-slate dark:prose-invert max-w-none space-y-8 text-muted-foreground">
            <section>
              <h2 className="text-xl font-bold text-foreground">1. Acceptance of Terms</h2>
              <p>By accessing or using Image Optimizer Suite ("the Service"), you agree to be bound by these Terms & Conditions. If you do not agree to these terms, please do not use the Service.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">2. Description of Service</h2>
              <p>Image Optimizer Suite provides free, browser-based image processing tools including image compression, format conversion, editing, PDF tools, and other utilities. All processing occurs client-side in the user's browser. No files are uploaded to our servers.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">3. Acceptable Use</h2>
              <p>You agree to use the Service only for lawful purposes. You must not:</p>
              <ul>
                <li>Use the Service to process, create, or distribute illegal, harmful, or offensive content</li>
                <li>Process images that violate intellectual property rights of others without proper authorization</li>
                <li>Attempt to disrupt, overwhelm, or interfere with the Service</li>
                <li>Use the Service for commercial activities that violate our terms</li>
                <li>Scrape, crawl, or automate requests to the Service in a manner that disrupts service availability</li>
              </ul>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">4. Intellectual Property</h2>
              <p>The Service and its original content, features, and functionality are and will remain the exclusive property of Image Optimizer Suite. You retain full ownership of any images you process using our tools. We claim no rights over your files.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">5. Disclaimer of Warranties</h2>
              <p>The Service is provided on an "AS IS" and "AS AVAILABLE" basis without any warranties of any kind, either express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, or non-infringement.</p>
              <p>We do not warrant that:</p>
              <ul>
                <li>The Service will be uninterrupted or error-free</li>
                <li>The results obtained from using the Service will be accurate or reliable</li>
                <li>The quality of the processed images will meet your expectations</li>
              </ul>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">6. Limitation of Liability</h2>
              <p>To the fullest extent permitted by applicable law, Image Optimizer Suite shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of data, arising from your use of the Service, even if we have been advised of the possibility of such damages.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">7. Advertising</h2>
              <p>We display Google AdSense advertisements on our Service. These ads are served by Google and are subject to Google's advertising policies. We do not control the content of third-party advertisements.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">8. Modifications to the Service</h2>
              <p>We reserve the right to modify or discontinue the Service (or any part thereof) at any time, with or without notice. We shall not be liable to you or any third party for any modification, suspension, or discontinuation of the Service.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">9. Governing Law</h2>
              <p>These Terms shall be governed by and construed in accordance with applicable laws, without regard to conflict of law provisions.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">10. Contact Us</h2>
              <p>Questions about these Terms? Contact us at: <a href="mailto:vikasve805286@gmail.com" className="text-primary hover:underline">vikasve805286@gmail.com</a></p>
            </section>
          </div>
          <AdPlaceholder className="mt-10" />
        </div>
      </div>
    </>
  );
}
