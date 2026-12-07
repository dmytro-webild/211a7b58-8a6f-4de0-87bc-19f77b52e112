import { motion, useReducedMotion } from "motion/react";
import { ShieldCheck, Zap, Check, MessageSquare } from "lucide-react";
import Reveal from "@/components/kit/Reveal";
import ButtonStagger from "@/components/buttons/ButtonStagger";

type Product = {
  id: string;
  title: string;
  tagline: string;
  price: string;
  period: string;
  badge: string;
  stripeUrl: string;
  features: string[];
};

export default function ShopPage() {
  const reduce = useReducedMotion() ?? false;

  const products: Product[] = [
    {
      id: "basic",
      title: "Basic Web Launch",
      tagline: "High-converting web launch for startups",
      price: "£500",
      period: "GBP / One-time",
      badge: "Popular Launch",
      stripeUrl: "https://buy.stripe.com/cNi14mfVK2rOfFv6TU8bS04",
      features: [
        "Landing page & brand setup",
        "2 to 3 weeks delivery",
        "3-month support included",
        "Basic analytics setup",
        "Mobile & responsive design",
        "Fast performance optimization"
      ]
    },
    {
      id: "silver",
      title: "Silver Tier Scaling",
      tagline: "Complete website redesign & growth system",
      price: "£1,000",
      period: "GBP / One-time",
      badge: "Best Value",
      stripeUrl: "https://buy.stripe.com/bJe4gycJy4zW50R2DE8bS05",
      features: [
        "Full multi-page website & CMS",
        "4 to 6 weeks delivery",
        "12-month support included",
        "SEO & conversion strategy",
        "Custom animations & 3D hero",
        "Lead capture integration"
      ]
    },
    {
      id: "diamond",
      title: "DIAMOND TIER Custom",
      tagline: "Enterprise design partnership & infrastructure",
      price: "£2,500",
      period: "GBP / Custom",
      badge: "Enterprise",
      stripeUrl: "https://buy.stripe.com/8x27sKbFu1nKalbemm8bS03",
      features: [
        "Custom web infrastructure",
        "Tailored timeline & sprint focus",
        "24/7 priority support",
        "Dedicated design & dev team",
        "Custom API & web app integration",
        "Continuous CRO & optimization"
      ]
    },
    {
      id: "ui-kit",
      title: "Auxent Design System",
      tagline: "Figma & React component library",
      price: "£150",
      period: "GBP / Lifetime",
      badge: "Digital Product",
      stripeUrl: "https://buy.stripe.com/test_ui_kit",
      features: [
        "60+ production-ready components",
        "Tailwind CSS v4 token system",
        "Figma source files included",
        "Lifetime access & updates"
      ]
    },
    {
      id: "funnel-deck",
      title: "Conversion Funnel Strategy",
      tagline: "Blueprint deck for high-converting funnels",
      price: "£299",
      period: "GBP / Template",
      badge: "Strategy Kit",
      stripeUrl: "https://buy.stripe.com/test_funnel",
      features: [
        "15 proven wireframe blueprints",
        "Copywriting formulas & triggers",
        "Analytics & goal tracking setup",
        "CRO audit checklist"
      ]
    },
    {
      id: "seo-audit",
      title: "SEO & Speed Audit",
      tagline: "In-depth web vitals & technical optimization",
      price: "£350",
      period: "GBP / Audit",
      badge: "Service Add-on",
      stripeUrl: "https://buy.stripe.com/test_seo_audit",
      features: [
        "Core Web Vitals diagnostic report",
        "Technical SEO roadmap",
        "Page load speed optimization plan",
        "1-on-1 strategy walkthrough call"
      ]
    }
  ];

  return (
    <div className="relative isolate min-h-svh pb-[var(--section-space)] pt-[clamp(6rem,14svh,9rem)] text-foreground">
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(2.5rem,4vw,4rem)]">
        {/* Shop Header */}
        <div className="kit-glass flex flex-col p-[1.375rem] lg:p-[clamp(2rem,3vw,3rem)]">
          <Reveal variant="fade">
            <p className="whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase leading-[1.5]">
              00 / Store & Services
            </p>
          </Reveal>

          <div className="mt-[1.75rem] flex flex-col gap-[1.5rem] lg:mt-[2.5rem] lg:flex-row lg:items-end lg:justify-between lg:gap-[3rem]">
            <Reveal variant="up" delay={0.1}>
              <h1 className="max-w-[12em] text-balance text-[length:var(--text-h1)] leading-[1] tracking-[-0.045em]">
                Select your package or product
              </h1>
            </Reveal>

            <Reveal variant="up" delay={0.2}>
              <div className="flex flex-col gap-2">
                <p className="max-w-[34rem] text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">
                  THANK YOU FOR CHOOSING AUXENT. Instant checkout secured by Stripe.
                </p>
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                  <MessageSquare className="size-4 shrink-0" />
                  <span>UPON PAYMENT CONTACT XANDER ON WHATSAPP: +447745883933</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Product Grid */}
        <ul className="grid grid-cols-1 gap-[0.75rem] lg:grid-cols-3 lg:gap-[1rem]">
          {products.map((product, index) => (
            <motion.li
              key={product.id}
              initial={reduce ? false : "hide"}
              whileInView="show"
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              className="h-full"
            >
              <motion.div
                variants={{
                  hide: { clipPath: "inset(100% 0% 0% 0%)" },
                  show: {
                    clipPath: "inset(0% 0% 0% 0%)",
                    transition: { duration: 0.7, ease: [0.19, 1, 0.22, 1], delay: index * 0.06 }
                  }
                }}
                className="kit-card flex h-full flex-col p-[clamp(1.25rem,1.8vw,1.5rem)] [container-type:inline-size]"
              >
                <div className="flex items-center justify-between gap-2 border-b border-border pb-[1rem]">
                  <span className="font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-muted-foreground">
                    {product.badge}
                  </span>
                  {product.id === "silver" && (
                    <span className="bg-accent px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent-foreground">
                      ★ Most Popular
                    </span>
                  )}
                </div>

                <h2 className="mt-[1.25rem] text-balance font-heading text-[length:var(--text-h3)] leading-[1.1]">
                  {product.title}
                </h2>
                <p className="mt-[0.5rem] text-[length:var(--text-body)] leading-[1.4] text-muted-foreground">
                  {product.tagline}
                </p>

                <p className="mt-[clamp(1.75rem,2.5vw,2.5rem)] whitespace-nowrap font-heading text-[length:min(var(--text-h2),17cqi)] leading-[1] tracking-[var(--heading-tracking)]">
                  {product.price}
                </p>
                <p className="mt-[0.5rem] whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-muted-foreground">
                  {product.period}
                </p>

                <ul className="mt-[clamp(1.5rem,2vw,2rem)] flex flex-col gap-[0.75rem] border-t border-border pt-[1.25rem]">
                  {product.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-[length:var(--text-body)] leading-[1.4]">
                      <Check className="mt-1 size-3.5 shrink-0 text-accent" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-[clamp(1.75rem,2.5vw,2.5rem)]">
                  <ButtonStagger
                    text={`Buy Now — ${product.price}`}
                    href={product.stripeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary w-full justify-between !px-[1.25rem] !py-[1rem]"
                    icon={
                      <svg aria-hidden="true" viewBox="0 0 12 12" className="size-[0.75rem]" fill="none" stroke="currentColor" strokeWidth="1.3">
                        <path d="M2.5 9.5l7-7M4 2.5h5.5V8" />
                      </svg>
                    }
                  />
                </div>
              </motion.div>
            </motion.li>
          ))}
        </ul>

        {/* Security & Stripe Info Banner */}
        <div className="kit-glass flex flex-col justify-between gap-6 p-[clamp(1.5rem,2.5vw,2.5rem)] lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <div className="flex size-10 shrink-0 items-center justify-center bg-accent/15 text-accent">
              <ShieldCheck className="size-5" />
            </div>
            <div>
              <h3 className="font-heading text-[length:var(--text-h3)] leading-tight">
                Encrypted & Secure Checkout
              </h3>
              <p className="mt-1 text-[length:var(--text-body)] text-muted-foreground">
                All transactions are processed via Stripe Checkout with end-to-end 256-bit SSL encryption.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-muted-foreground">
            <Zap className="size-4 text-accent" />
            <span>Instant Access & Receipt</span>
          </div>
        </div>
      </div>
    </div>
  );
}
