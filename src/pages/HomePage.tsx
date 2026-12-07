import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import AboutStatementBand from "@/components/sections/about/AboutStatementBand";
import ServicesGhostList from "@/components/sections/features/ServicesGhostList";
import PricingScopeColumns from "@/components/sections/pricing/PricingScopeColumns";
import LiquidGlassCarouselSection from "@/components/sections/showcase/LiquidGlassCarouselSection";
import TestimonialPortraitQuote from "@/components/sections/testimonial/TestimonialPortraitQuote";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import ModelStage from "@/components/kit/ModelStage";
import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";

export default function HomePage() {
  return (
    <>
      <ModelStage
        shape="arcs"
        fixed={{
          sm: {
            y: 0.8,
            scale: 0.7
          },
          scroll: {
            rotate: 540,
            tilt: 14,
            scale: 0.08,
            x: 0.05
          }
        }}
        dpr={{
          lg: 1.5,
          sm: 1.25
        }}
      />

      <LoaderWordmarkHandoff
        brand="Auxent"
      />

      <div id="hero" data-webild-section="HeroShapeSplit" data-webild-section-id="HeroShapeSplit-1" data-section="hero" className="relative z-[45]">
        <HeroShapeSplit
          tag="Auxent Design"
          title="Scalable web design for ambitious brands"
          description="We craft high-performance digital products engineered for conversion and growth."
          primaryButton={{
            text: "Explore services",
            href: "#services"
          }}
          secondaryButton={{
            text: "View pricing",
            href: "#pricing"
          }}
          scrollLabel="Scroll to explore"
          introDelay={1.7}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementBand" data-webild-section-id="AboutStatementBand-1" data-section="about" className="relative z-[45]">
        <AboutStatementBand
          tag="01 / Philosophy"
          title="Engineered for conversion, built to scale"
          description="Great digital products must look exceptional and perform flawlessly. We build clean design systems and clean codebases designed to turn traffic into long-term growth."
          button={{
            text: "Our services",
            href: "#services"
          }}
          visionTag="02 / Focus"
          items={[
            {
              title: "DESIGN"
            },
            {
              title: "CODE"
            },
            {
              title: "GROWTH"
            }
          ]}
          line="✦ Precision built for growth."
        />
      </div>

      <div id="services" data-webild-section="ServicesGhostList" data-webild-section-id="ServicesGhostList-1" data-section="services" className="relative z-[45]">
        <ServicesGhostList
          tag="Capabilities"
          items={[
            {
              title: "UX Research",
              description: "User-centric design backed by deep data and behavioral insights."
            },
            {
              title: "UI Design",
              description: "Refined modern interfaces crafted to establish industry-leading brand standards."
            },
            {
              title: "Web Development",
              description: "Robust, fast, and scalable front-end and back-end code infrastructure."
            },
            {
              title: "Brand Strategy",
              description: "Cohesive digital identity systems designed for growing technology brands."
            },
            {
              title: "Conversion Ops",
              description: "Data-led layout tweaks and funnels structured to capture qualified leads.",
              button: {
                text: "Get proposal",
                href: "#contact"
              }
            },
            {
              title: "Maintenance",
              description: "Continuous updates and technical care to keep your platform at peak performance."
            },
            {
              title: "Integration",
              description: "Seamless connections between your site and modern marketing or sales tools."
            }
          ]}
          description="End-to-end digital product design, development, and growth optimization."
        />
      </div>

      <div id="pricing" data-webild-section="PricingScopeColumns" data-webild-section-id="PricingScopeColumns-1" data-section="pricing" className="relative z-[45]">
        <PricingScopeColumns
          tag="Pricing Tiers"
          title="Engagement models"
          description="Select the package aligned with your scope, product goals, and scaling pace. UPON PAYMENT CONTACT XANDER ON WHATSAPP +447745883933."
          items={[
            {
              title: "Basic",
              description: "For startups needing a focused, high-converting web launch.",
              price: "£500",
              period: "GBP / Project",
              specs: [
                {
                  label: "Scope",
                  value: "Landing page & brand setup"
                },
                {
                  label: "Delivery",
                  value: "2 to 3 weeks"
                },
                {
                  label: "Support",
                  value: "3-month support included"
                },
                {
                  label: "Features",
                  value: "Basic analytics setup"
                }
              ],
              button: {
                text: "Pay £500 via Stripe",
                href: "https://buy.stripe.com/cNi14mfVK2rOfFv6TU8bS04"
              }
            },
            {
              title: "Silver Tier",
              description: "Complete website redesign and scaling system for active brands.",
              price: "£1,000",
              period: "GBP / Project",
              specs: [
                {
                  label: "Scope",
                  value: "Full website & CMS"
                },
                {
                  label: "Delivery",
                  value: "4 to 6 weeks"
                },
                {
                  label: "Support",
                  value: "12-month support included"
                },
                {
                  label: "Features",
                  value: "SEO & conversion strategy"
                }
              ],
              button: {
                text: "Pay £1,000 via Stripe",
                href: "https://buy.stripe.com/bJe4gycJy4zW50R2DE8bS05"
              }
            },
            {
              title: "DIAMOND TIER",
              description: "Comprehensive design partnership and custom infrastructure.",
              price: "£2,500",
              period: "GBP / Custom",
              specs: [
                {
                  label: "Scope",
                  value: "Custom web infrastructure"
                },
                {
                  label: "Delivery",
                  value: "Tailored timeline"
                },
                {
                  label: "Support",
                  value: "24/7 priority support"
                },
                {
                  label: "Features",
                  value: "Dedicated design team"
                }
              ],
              button: {
                text: "Pay £2,500 via Stripe",
                href: "https://buy.stripe.com/8x27sKbFu1nKalbemm8bS03"
              }
            }
          ]}
        />
      </div>

      <div id="showcase" data-webild-section="LiquidGlassCarouselSection" data-webild-section-id="LiquidGlassCarouselSection-1" data-section="showcase" className="relative z-[45]">
        <LiquidGlassCarouselSection
          tag="05 / Showcase"
          title="Work in motion"
          description="Photos bend and split into colour as projects slide through our custom liquid glass lens."
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPortraitQuote" data-webild-section-id="TestimonialPortraitQuote-1" data-section="testimonial" className="relative z-[45]">
        <TestimonialPortraitQuote
          label="What Clients Say"
          title="Trusted by Visionaries"
          items={[
            {
              quote: "Auxent delivered a flexible design system that scaled our web product immediately across all platforms.",
              name: "Owen Kelly",
              role: "CTO, RiverTech",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-smiling-indian-businessman-office_1262-3271.jpg",
              imageAlt: "Portrait of smiling Indian businessman in office"
            },
            {
              quote: "The conversion growth and modern layout exceeded our expectations within the first month of launching.",
              name: "Hannah Walsh",
              role: "CEO, Bloom Inc.",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-confident-businesswoman-smiling_23-2148452708.jpg",
              imageAlt: "Portrait of confident businesswoman smiling"
            },
            {
              quote: "Their team was instrumental in driving our design-led strategy, creating a high-performance web experience.",
              name: "Andre Reid",
              role: "Product Manager, Flux",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-confident-man-wearing-sunglasses_176474-85953.jpg",
              imageAlt: "Portrait of a young confident man wearing sunglasses"
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactUnderlineForm" data-webild-section-id="ContactUnderlineForm-1" data-section="contact" className="relative z-[45]">
        <ContactUnderlineForm
          title="Start a project"
          fields={[
            {
              name: "name",
              label: "Full name",
              placeholder: "Enter your full name",
              required: true
            },
            {
              name: "email",
              label: "Work email",
              type: "email",
              placeholder: "hello@auxent.co.uk",
              required: true
            },
            {
              name: "company",
              label: "Company URL",
              placeholder: "company.co.uk"
            },
            {
              name: "message",
              label: "Project details",
              type: "textarea",
              placeholder: "Describe your scope, budget, or timeline.",
              required: true
            }
          ]}
          servicesLabel="Project scope"
          services={[
            "UI/UX Design",
            "Web Engineering",
            "Conversion Growth",
            "Full Product",
            "Other Scope"
          ]}
          button={{
            text: "Book discovery call"
          }}
          successText="Message sent, thank you."
          sendingText="Sending enquiry..."
          errorText="Failed to send, try again."
        />
      </div>
    </>
  );
}
