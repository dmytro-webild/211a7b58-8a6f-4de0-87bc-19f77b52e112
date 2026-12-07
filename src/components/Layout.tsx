import { useState } from "react";
import { Outlet } from "react-router-dom";
import NavbarMenuPill from "@/components/navbars/NavbarMenuPill";
import FooterWordmarkLanding from "@/components/sections/footer/FooterWordmarkLanding";
import { ContactModal } from "@/components/ContactModal";

export default function Layout() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarMenuPill
          brand="Auxent Design"
          navItems={[
            {
              name: "About",
              href: "/#about"
            },
            {
              name: "Services",
              href: "/#services"
            },
            {
              name: "Pricing",
              href: "/#pricing"
            },
            {
              name: "Payment",
              href: "/payment"
            },
            {
              name: "Work",
              href: "/#showcase"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
          onContactClick={() => setContactOpen(true)}
          contact={{
            text: "hello@auxent.co.uk",
            href: "mailto:hello@auxent.co.uk"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer" className="relative z-[45]">
        <FooterWordmarkLanding
          brand="Auxent Design"
          links={[
            {
              text: "Services",
              href: "/#services"
            },
            {
              text: "Pricing",
              href: "/#pricing"
            },
            {
              text: "Payment",
              href: "/payment"
            },
            {
              text: "Privacy Policy",
              href: "#"
            },
            {
              text: "Terms of Service",
              href: "#"
            }
          ]}
          tagline="High-performance digital experiences built to scale."
          copyright="© 2026 Auxent Design. All rights reserved."
        />
      </footer>
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
