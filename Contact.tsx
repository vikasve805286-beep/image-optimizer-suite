import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Clock, MessageSquare, CheckCircle, AlertCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useSubmitContact } from "@workspace/api-client-react";
import SEO from "@/components/SEO";
import AdPlaceholder from "@/components/AdPlaceholder";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(2, "Subject must be at least 2 characters").max(200),
  message: z.string().min(10, "Message must be at least 10 characters").max(5000),
});
type ContactForm = z.infer<typeof contactSchema>;

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const form = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const { mutate, isPending } = useSubmitContact({
    mutation: {
      onSuccess: () => { setSubmitted(true); setError(""); },
      onError: () => { setError("Something went wrong. Please try again or email us directly."); },
    },
  });

  const onSubmit = (values: ContactForm) => {
    setError("");
    mutate({ data: values });
  };

  return (
    <>
      <SEO
        title="Contact Us — Image Optimizer Suite"
        description="Contact the Image Optimizer Suite team. We usually respond within 24-48 hours. Email: vikasve805286@gmail.com"
        canonical="/contact"
      />
      <div className="min-h-screen pt-24 pb-20">
        <section className="bg-gradient-to-br from-slate-50 via-blue-50/40 to-white dark:from-slate-950 dark:via-blue-950/20 dark:to-slate-900 py-16 mb-12 border-b border-border">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <motion.h1
              className="text-4xl sm:text-5xl font-extrabold text-foreground mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Contact <span className="text-primary">Us</span>
            </motion.h1>
            <p className="text-xl text-muted-foreground">Have a question or feedback? We'd love to hear from you.</p>
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AdPlaceholder className="mb-10" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-card border border-card-border rounded-2xl p-6">
                <div className="w-10 h-10 bg-blue-50 dark:bg-blue-950 rounded-lg flex items-center justify-center mb-3">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">Email Us</h3>
                <a
                  href="mailto:vikasve805286@gmail.com"
                  className="text-sm text-primary hover:underline break-all"
                  data-testid="link-contact-email"
                >
                  vikasve805286@gmail.com
                </a>
              </div>

              <div className="bg-card border border-card-border rounded-2xl p-6">
                <div className="w-10 h-10 bg-blue-50 dark:bg-blue-950 rounded-lg flex items-center justify-center mb-3">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">Response Time</h3>
                <p className="text-sm text-muted-foreground">We usually respond within <strong className="text-foreground">24-48 hours</strong>.</p>
              </div>

              <div className="bg-card border border-card-border rounded-2xl p-6">
                <div className="w-10 h-10 bg-blue-50 dark:bg-blue-950 rounded-lg flex items-center justify-center mb-3">
                  <MessageSquare className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">What to Include</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Tool name (if applicable)</li>
                  <li>• Browser and OS version</li>
                  <li>• Steps to reproduce any issue</li>
                  <li>• Screenshots if helpful</li>
                </ul>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-card border border-card-border rounded-2xl p-8">
                {submitted ? (
                  <motion.div
                    className="text-center py-12"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-foreground mb-2">Message Sent!</h2>
                    <p className="text-muted-foreground">
                      Thank you for reaching out. We'll respond within 24-48 hours.
                    </p>
                  </motion.div>
                ) : (
                  <>
                    <h2 className="text-2xl font-bold text-foreground mb-6">Send us a Message</h2>
                    {error && (
                      <div className="flex items-center gap-3 bg-destructive/10 border border-destructive/20 text-destructive rounded-lg px-4 py-3 mb-6 text-sm">
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                        {error}
                      </div>
                    )}
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Full Name</FormLabel>
                                <FormControl>
                                  <Input placeholder="John Smith" data-testid="input-contact-name" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Email Address</FormLabel>
                                <FormControl>
                                  <Input type="email" placeholder="john@example.com" data-testid="input-contact-email" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                        <FormField
                          control={form.control}
                          name="subject"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Subject</FormLabel>
                              <FormControl>
                                <Input placeholder="How can we help you?" data-testid="input-contact-subject" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Message</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="Describe your question or issue in detail..."
                                  className="min-h-[140px] resize-none"
                                  data-testid="textarea-contact-message"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <Button
                          type="submit"
                          disabled={isPending}
                          className="w-full h-11 font-semibold"
                          data-testid="button-contact-submit"
                        >
                          {isPending ? "Sending..." : "Send Message"}
                        </Button>
                      </form>
                    </Form>
                  </>
                )}
              </div>
            </div>
          </div>

          <AdPlaceholder className="mt-10" />
        </div>
      </div>
    </>
  );
}
