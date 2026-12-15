import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/layout/Sections";
import { categories, company, officeMapEmbedSrc } from "@/lib/catalog";

const officeImageSrc =
  "https://cdn.shopify.com/s/files/1/0528/5468/5847/files/WhatsApp_Image_2026-08-05_at_19.21.11.jpg?v=1785959806";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Sales | Polaris Global Store Corp." },
      {
        name: "description",
        content:
          "Contact Polaris for quotations, meetings, customer onboarding and supplier enquiries related to retail supply programs.",
      },
      { property: "og:title", content: "Contact Sales | Polaris Global Store Corp." },
      { property: "og:description", content: "Request a quotation, book a meeting or start a new retail supply conversation." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Talk to a retail supply specialist"
        copy="Share your requirements, target dates and program goals. We will route the inquiry to the right Polaris contact."
        image="/images/hero-main.jpg"
      />

      <section className="shell mt-16 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-border bg-card p-7 shadow-soft md:p-10">
          {sent ? (
            <div className="py-14 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-secondary" aria-hidden="true" />
              <h2 className="mt-5 text-xl font-semibold text-foreground">Enquiry received</h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
                Thank you — our sales team will respond within one business day with pricing and lead times.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-7 rounded-full border border-border px-6 py-3 text-sm font-semibold text-primary hover:bg-accent"
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <form
              className="grid gap-5 sm:grid-cols-2"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <h2 className="sm:col-span-2 text-xl font-semibold text-foreground">Request a quotation</h2>
              <Field label="Full name" name="name" required />
              <Field label="Company" name="company" required />
              <Field label="Work email" name="email" type="email" required />
              <Field label="Phone" name="phone" type="tel" />
              <label className="sm:col-span-2 block text-sm">
                <span className="font-semibold text-foreground">Enquiry type</span>
                <select
                  name="interest"
                  className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-secondary focus:ring-2 focus:ring-ring/30"
                >
                  <option>Request a Quote</option>
                  <option>Book a Meeting</option>
                  <option>Become a Customer</option>
                  <option>Supplier Enquiries</option>
                  {categories.map((c) => (
                    <option key={c.slug}>{c.name}</option>
                  ))}
                </select>
              </label>
              <label className="sm:col-span-2 block text-sm">
                <span className="font-semibold text-foreground">Requirement details</span>
                <textarea
                  name="message"
                  rows={5}
                  required
                  placeholder="Products, quantities, sizes, target delivery date…"
                  className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-secondary focus:ring-2 focus:ring-ring/30"
                />
              </label>
              <button
                type="submit"
                className="sm:col-span-2 rounded-full bg-secondary px-7 py-3.5 text-sm font-semibold text-secondary-foreground shadow-soft transition-colors hover:bg-primary"
              >
                Submit enquiry
              </button>
            </form>
          )}
        </div>

        <aside className="space-y-4">
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
            <img
              src={officeImageSrc}
              alt="Polaris Global Store Corp. office"
              className="h-56 w-full object-cover"
              loading="lazy"
            />
            <div className="p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">Office</h2>
              <p className="mt-2 text-sm text-muted-foreground">{company.address}</p>
            </div>
          </div>
          <InfoCard Icon={Mail} title="Email">
            <a href={`mailto:${company.email}`} className="text-secondary hover:underline">
              {company.email}
            </a>
          </InfoCard>
          <InfoCard Icon={Phone} title="Phone">
            <a href={`tel:${company.phone.replace(/[^\d+]/g, "")}`} className="text-secondary hover:underline">
              {company.phone}
            </a>
          </InfoCard>
          <InfoCard Icon={Clock} title="Business Hours">
            {company.hours}
          </InfoCard>
        </aside>
      </section>

      <section className="shell mt-16 mb-24 overflow-hidden rounded-3xl border border-border shadow-soft">
        <iframe
          title="Polaris Global Store Corp. office location"
          src={officeMapEmbedSrc}
          loading="lazy"
          className="h-96 w-full border-0"
        />
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block text-sm">
      <span className="font-semibold text-foreground">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-secondary focus:ring-2 focus:ring-ring/30"
      />
    </label>
  );
}

function InfoCard({
  Icon,
  title,
  children,
}: {
  Icon: typeof Mail;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
      </span>
      <h2 className="mt-4 text-sm font-semibold uppercase tracking-wider text-primary">{title}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{children}</p>
    </div>
  );
}
