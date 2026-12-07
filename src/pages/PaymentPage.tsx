import { motion, useReducedMotion } from "motion/react";
import { ShieldCheck, Zap, MessageSquare, Check, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/kit/Reveal";
import ButtonStagger from "@/components/buttons/ButtonStagger";

type PaymentTier = {
  id: string;
  title: string;
  tagline: string;
  price: string;
  period: string;
  badge: string;
  stripeUrl: string;
  features: string[];
};

export default function PaymentPage() {
  const reduce = useReducedMotion() ?? false;

  const tiers: PaymentTier[] = [
    {
      id: "tier-1",
      title: "Tier 1 — Basic",
      tagline: "High-converting web launch for startups",
      price: "£500",
      period: "GBP / One-time",
      badge: "Basic Launch",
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
      id: "tier-2",
      title: "Tier 2 — Silver Tier",
      tagline: "Complete website redesign & growth system",
      price: "£1,000",
      period: "GBP / One-time",
      badge: "Silver Tier",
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
      id: "tier-3",
      title: "TIER 3 — DIAMOND TIER",
      tagline: "Enterprise design partnership & infrastructure",
      price: "£2,500",
      period: "GBP / Custom",
      badge: "DIAMOND TIER",
      stripeUrl: "https://buy.stripe.com/8x27sKbFu1nKalbemm8bS03",
      features: [
        "Custom web infrastructure",
        "Tailored timeline & sprint focus",
        "24/7 priority support",
        "Dedicated design & dev team",
        "Custom API & web app integration",
        "Continuous CRO & optimization"
      ]
    }
  ];

  return (
    <div className="relative isolate min-h-svh pb-[var(--section-space)] pt-[clamp(6rem,14svh,9rem)] text-foreground">
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(2.5rem,4vw,4rem)]">
        
        {/* Payment Banner / Notice */}
        <div className="kit-glass flex flex-col p-[1.375rem] lg:p-[clamp(2rem,3vw,3rem)]">
          <Reveal variant="fade">
            <p className="whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase leading-[1.5]">
              00 / Payment & Checkout
            </p>
          </Reveal>

          <div className="mt-[1.75rem] flex flex-col gap-[1.5rem] lg:mt-[2.5rem] lg:flex-row lg:items-end lg:justify-between lg:gap-[3rem]">
            <Reveal variant="up" delay={0.1}>
              <h1 className="max-w-[14em] text-balance text-[length:var(--text-h1)] leading-[1] tracking-[-0.045em]">
                THANK YOU FOR CHOOSING AUXENT
              </h1>
            </Reveal>

            <Reveal variant="up" delay={0.2}>
              <div className="flex flex-col gap-3">
                <p className="max-w-[34rem] text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">
                  Select your package below to proceed with secure Stripe payment.
                </p>
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                  <MessageSquare className="size-4 shrink-0" />
                  <span>UPON PAYMENT CONTACT XANDER ON WHATSAPP: +447745883933</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Highlighted WhatsApp Contact Card */}
        <div className="kit-card flex flex-col justify-between gap-6 p-[clamp(1.5rem,2.5vw,2.5rem)] border border-accent/40 bg-accent/5 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent/20 text-accent">
              <MessageSquare className="size-6" />
            </div>
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-accent font-semibold">
                Post-Payment Confirmation
              </span>
              <h3 className="mt-1 font-heading text-[length:var(--text-h3)] leading-tight">
                UPON PAYMENT CONTACT XANDER ON WHATSAPP
              </h3>
              <p className="mt-1 text-[length:var(--text-body)] text-muted-foreground">
                Reach Xander directly on WhatsApp at <strong className="text-foreground">+447745883933</strong> with your payment confirmation to kickstart your project.
              </p>
            </div>
          </div>
          <ButtonStagger
            text="Message Xander on WhatsApp"
            href="https://wa.me/447745883933"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary shrink-0 gap-2 !px-6 !py-3 font-mono text-xs font-semibold uppercase tracking-wider"
            icon={<ArrowUpRight className="size-4" />}
          />
        </div>

        {/* Tier Cards Grid */}
        <ul className="grid grid-cols-1 gap-[0.75rem] lg:grid-cols-3 lg:gap-[1rem]">
          {tiers.map((tier, index) => (
            <motion.li
              key={tier.id}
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
                    {tier.badge}
                  </span>
                  {tier.id === "tier-2" && (
                    <span className="bg-accent px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent-foreground">
                      ★ Popular Tier
                    </span>
                  )}
                </div>

                <h2 className="mt-[1.25rem] text-balance font-heading text-[length:var(--text-h3)] leading-[1.1]">
                  {tier.title}
                </h2>
                <p className="mt-[0.5rem] text-[length:var(--text-body)] leading-[1.4] text-muted-foreground">
                  {tier.tagline}
                </p>

                <p className="mt-[clamp(1.75rem,2.5vw,2.5rem)] whitespace-nowrap font-heading text-[length:min(var(--text-h2),17cqi)] leading-[1] tracking-[var(--heading-tracking)]">
                  {tier.price}
                </p>
                <p className="mt-[0.5rem] whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-muted-foreground">
                  {tier.period}
                </p>

                <ul className="mt-[clamp(1.5rem,2vw,2rem)] flex flex-col gap-[0.75rem] border-t border-border pt-[1.25rem]">
                  {tier.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-[length:var(--text-body)] leading-[1.4]">
                      <Check className="mt-1 size-3.5 shrink-0 text-accent" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-[clamp(1.75rem,2.5vw,2.5rem)]">
                  <ButtonStagger
                    text={`Pay ${tier.price} via Stripe`}
                    href={tier.stripeUrl}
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

        {/* Security & Stripe Banner */}
        <div className="kit-glass flex flex-col justify-between gap-6 p-[clamp(1.5rem,2.5vw,2.5rem)] lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <div className="flex size-10 shrink-0 items-center justify-center bg-accent/15 text-accent">
              <ShieldCheck className="size-5" />
            </div>
            <div>
              <h3 className="font-heading text-[length:var(--text-h3)] leading-tight">
                Encrypted Stripe Payment
              </h3>
              <p className="mt-1 text-[length:var(--text-body)] text-muted-foreground">
                All payments are processed securely via Stripe Checkout with end-to-end 256-bit SSL encryption.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-muted-foreground">
            <Zap className="size-4 text-accent" />
            <span>Instant Confirmation</span>
          </div>
        </div>

      </div>
    </div>
  );
}
