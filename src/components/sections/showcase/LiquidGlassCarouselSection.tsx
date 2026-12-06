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
    image: "https://img.b2bpic.net/free-photo/close-up-admin-office-sing-tablet-design-machine-learning-algorithms_482257-112941.jpg",
    title: "Apex Fintech",
    subtitle: "Financial Analytics & Design System",
    alt: "Close up of admin in office sing tablet to design machine learning algorithms"
  },
  {
    image: "https://img.b2bpic.net/free-psd/business-strategy-landing-page-template_23-2150689897.jpg",
    title: "Vortex OS",
    subtitle: "Cloud Infrastructure & Dashboard",
    alt: "Business strategy landing page template"
  },
  {
    image: "https://img.b2bpic.net/free-photo/close-up-hand-holding-card_23-2149241415.jpg",
    title: "Kura Studio",
    subtitle: "E-Commerce Experience & Motion",
    alt: "Close up hand holding card"
  },
  {
    image: "https://img.b2bpic.net/free-photo/technology-concept-with-futuristic-element_23-2151910928.jpg",
    title: "Synthetix AI",
    subtitle: "Machine Learning Workspace",
    alt: "Technology concept with futuristic element"
  },
  {
    image: "https://img.b2bpic.net/free-photo/high-angle-measuring-tools-still-life_23-2150440940.jpg",
    title: "Nexus Systems",
    subtitle: "Enterprise Security & Conversion Ops",
    alt: "High angle measuring tools still life"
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
