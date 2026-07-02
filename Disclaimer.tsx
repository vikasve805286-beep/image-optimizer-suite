import SEO from "@/components/SEO";
import AdPlaceholder from "@/components/AdPlaceholder";

export default function Disclaimer() {
  return (
    <>
      <SEO
        title="Disclaimer — Image Optimizer Suite"
        description="Disclaimer for Image Optimizer Suite. Important information about the use of our free online image processing tools."
        canonical="/disclaimer"
      />
      <div className="min-h-screen pt-24 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold text-foreground mb-2 mt-6">Disclaimer</h1>
          <p className="text-muted-foreground mb-8">Last updated: July 2, 2026</p>
          <AdPlaceholder className="mb-8" />
          <div className="prose prose-slate dark:prose-invert max-w-none space-y-8 text-muted-foreground">
            <section>
              <h2 className="text-xl font-bold text-foreground">General Disclaimer</h2>
              <p>The information and tools provided by Image Optimizer Suite ("the Service") are for general informational and utility purposes only. All tools are provided in good faith, but we make no representation or warranty of any kind regarding the accuracy, reliability, completeness, or suitability of the results for any particular purpose.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">Image Processing Results</h2>
              <p>The image processing tools on this website use web browser technologies including Canvas API and JavaScript. While we strive to provide high-quality results:</p>
              <ul>
                <li>Output quality may vary depending on your device, browser, and the original image characteristics</li>
                <li>Some operations (such as upscaling or format conversion) may result in quality differences compared to professional software</li>
                <li>We recommend always keeping a backup of original images before processing</li>
                <li>Results are not guaranteed to be identical across different browsers or devices</li>
              </ul>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">No Professional Advice</h2>
              <p>Content published on this website is not intended as a substitute for professional advice in areas such as digital rights management, copyright law, or professional image editing. Always consult a qualified professional for specific needs.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">Limitation of Responsibility</h2>
              <p>Image Optimizer Suite shall not be held responsible for any errors, omissions, or damages arising from the use of our tools, including but not limited to:</p>
              <ul>
                <li>Loss of original image files or data</li>
                <li>Damage to images or metadata during processing</li>
                <li>Any decision made in reliance upon information provided by the Service</li>
                <li>System crashes, browser incompatibilities, or performance issues</li>
              </ul>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">Third-Party Links & Advertising</h2>
              <p>The Service may contain links to external websites and third-party advertisements (via Google AdSense). These are provided for convenience and informational purposes only. We have no control over the content of those sites and accept no responsibility for them or for any loss or damage that may arise from your use of them.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">Copyright Notice</h2>
              <p>Users are solely responsible for ensuring they have the legal right to process, modify, and distribute any images they use with our tools. Image Optimizer Suite does not condone copyright infringement. Processing copyrighted material without authorization may violate applicable laws.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">Changes to This Disclaimer</h2>
              <p>We reserve the right to update this disclaimer at any time. Changes will be effective immediately upon posting to the website.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-foreground">Contact</h2>
              <p>Questions about this disclaimer? Contact us at: <a href="mailto:vikasve805286@gmail.com" className="text-primary hover:underline">vikasve805286@gmail.com</a></p>
            </section>
          </div>
          <AdPlaceholder className="mt-10" />
        </div>
      </div>
    </>
  );
}
