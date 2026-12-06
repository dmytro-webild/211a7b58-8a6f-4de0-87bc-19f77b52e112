import { LiquidGlassCarousel, type LiquidGlassItem } from "@/components/showcase/LiquidGlassCarousel";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type LiquidGlassCarouselSectionProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: LiquidGlassItem[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: LiquidGlassItem[] = [
  {
    image: "photo://modern dark web application dashboard interface",
    title: "Apex Fintech",
    subtitle: "Financial Analytics & Design System",
    alt: "Apex Fintech platform interface"
  },
  {
    image: "photo://sleek digital brand platform website design",
    title: "Vortex OS",
    subtitle: "Cloud Infrastructure & Dashboard",
    alt: "Vortex OS cloud dashboard"
  },
  {
    image: "photo://minimalist ecommerce interface web design",
    title: "Kura Studio",
    subtitle: "E-Commerce Experience & Motion",
    alt: "Kura Studio e-commerce site"
  },
  {
    image: "photo://futuristic technology web application UI",
    title: "Synthetix AI",
    subtitle: "Machine Learning Workspace",
    alt: "Synthetix AI workspace"
  },
  {
    image: "photo://contemporary dark architectural web design interface",
    title: "Nexus Systems",
    subtitle: "Enterprise Security & Conversion Ops",
    alt: "Nexus Systems platform"
  }
];

export default function LiquidGlassCarouselSection({
  tag = "05 / Selected Work",
  title = "Work in motion",
  description = "Photos bend and split into colour as projects slide through our custom liquid glass lens.",
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}: LiquidGlassCarouselSectionProps) {
  return (
    <section
      aria-label={ariaLabel ?? title ?? "Selected Work"}
      className={cn("relative py-[var(--section-space)] text-foreground overflow-hidden", className)}
    >
      <div className="w-[var(--container)] mx-auto flex flex-col items-center text-center mb-8">
        {tag && (
          <span className="font-mono text-[length:var(--text-label)] uppercase tracking-widest text-muted-foreground mb-3">
            {tag}
          </span>
        )}
        {title && (
          <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] leading-none font-normal tracking-tight text-foreground">
            {title}
          </h2>
        )}
        {description && (
          <p className="font-sans text-muted-foreground text-[length:var(--text-body-lg)] max-w-xl mt-4">
            {description}
          </p>
        )}
      </div>

      <div className="relative w-full">
        <LiquidGlassCarousel items={items} lensColor="var(--accent)" />
      </div>
    </section>
  );
}
