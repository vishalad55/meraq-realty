"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase";
import { siteConfig } from "@/lib/config";
import { Property } from "@/lib/types";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

function ContactContent() {
  const searchParams = useSearchParams();
  const preselectedProperty = searchParams.get("property") || "";

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    property_of_interest: preselectedProperty,
  });
  const [properties, setProperties] = useState<Property[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    supabase
      .from("properties")
      .select("title")
      .order("title")
      .then(({ data }) => {
        if (data) setProperties(data as Property[]);
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    // Try to save to Supabase (works when DB is connected)
    await supabase.from("enquiries").insert({
      name: form.name,
      email: form.email,
      phone: form.phone,
      message: form.message,
      property_of_interest: form.property_of_interest || null,
    });

    // Redirect to WhatsApp with full enquiry details
    const waText = encodeURIComponent(
      `New Enquiry — MoneRealty\n\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || "Not provided"}${form.property_of_interest ? `\nProperty: ${form.property_of_interest}` : ""}\n\nMessage: ${form.message}`
    );
    window.open(`https://wa.me/919000251596?text=${waText}`, "_blank");

    setSubmitted(true);
    setSubmitting(false);
  };

  return (
    <>
      <section className="pt-32 pb-24 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16"
          >
            <p className="text-xs tracking-[0.3em] uppercase text-gold mb-4">
              Connect
            </p>
            <h1 className="font-serif text-display-sm text-off-white mb-6">
              Get in <em className="font-normal italic text-gold">Touch</em>
            </h1>
            <p className="text-off-white/50 max-w-xl leading-relaxed">
              Whether you&apos;re looking to buy, sell, or simply explore — we&apos;d
              love to hear from you. Reach out and our team will respond within
              24 hours.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {submitted ? (
                <div className="border border-gold/30 p-12 text-center">
                  <div className="text-gold font-serif text-3xl mb-4">
                    Thank You
                  </div>
                  <p className="text-off-white/60 text-sm">
                    We&apos;ve received your enquiry and will get back to you
                    shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-off-white/40 mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="w-full bg-transparent border-b border-white/10 py-3 text-off-white focus:border-gold focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs tracking-[0.15em] uppercase text-off-white/40 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        className="w-full bg-transparent border-b border-white/10 py-3 text-off-white focus:border-gold focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs tracking-[0.15em] uppercase text-off-white/40 mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        className="w-full bg-transparent border-b border-white/10 py-3 text-off-white focus:border-gold focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-off-white/40 mb-2">
                      Property of Interest
                    </label>
                    <select
                      value={form.property_of_interest}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          property_of_interest: e.target.value,
                        })
                      }
                      className="w-full bg-transparent border-b border-white/10 py-3 text-off-white focus:border-gold focus:outline-none transition-colors"
                    >
                      <option value="" className="bg-charcoal">
                        Select a property (optional)
                      </option>
                      {properties.map((p) => (
                        <option
                          key={p.title}
                          value={p.title}
                          className="bg-charcoal"
                        >
                          {p.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-off-white/40 mb-2">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      className="w-full bg-transparent border-b border-white/10 py-3 text-off-white focus:border-gold focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  {error && (
                    <p className="text-red-400 text-sm">{error}</p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 bg-gold text-charcoal text-xs tracking-[0.2em] uppercase font-medium hover:bg-gold-light transition-colors disabled:opacity-50"
                    data-hover
                  >
                    {submitting ? "Sending..." : "Send Enquiry"}
                  </button>
                </form>
              )}
            </motion.div>

            {/* Contact Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-10"
            >
              <div>
                <h3 className="text-xs tracking-[0.2em] uppercase text-gold mb-4">
                  Email
                </h3>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-lg text-off-white/70 hover:text-gold transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </div>

              <div>
                <h3 className="text-xs tracking-[0.2em] uppercase text-gold mb-4">
                  Phone
                </h3>
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="text-lg text-off-white/70 hover:text-gold transition-colors"
                >
                  {siteConfig.contact.phone}
                </a>
              </div>

              <div>
                <h3 className="text-xs tracking-[0.2em] uppercase text-gold mb-4">
                  WhatsApp
                </h3>
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg text-off-white/70 hover:text-gold transition-colors"
                >
                  Message us on WhatsApp
                </a>
              </div>

              <div>
                <h3 className="text-xs tracking-[0.2em] uppercase text-gold mb-4">
                  Office
                </h3>
                <p className="text-off-white/50 leading-relaxed">
                  {siteConfig.contact.address}
                </p>
              </div>

              <div>
                <h3 className="text-xs tracking-[0.2em] uppercase text-gold mb-4">
                  Follow Us
                </h3>
                <div className="flex gap-6">
                  {Object.entries(siteConfig.social).map(([platform, url]) => (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm capitalize text-off-white/50 hover:text-gold transition-colors"
                      data-hover
                    >
                      {platform}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

    </>
  );
}

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Suspense
        fallback={
          <div className="pt-32 pb-32 text-center">
            <div className="inline-block w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
          </div>
        }
      >
        <ContactContent />
      </Suspense>
      <Footer />
    </main>
  );
}
