"use client";

import { Logo } from "@/components/Logo";
import { site } from "@/content/site";
import Link from "next/link";
import { useState } from "react";
import { FaInstagram, FaLinkedin } from "react-icons/fa";

export function Footer() {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  const socialLinks = [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/company/dreamers-creative-studios/",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/dreamerscreativestudios/",
    },
  ];

  return (
    <footer className="site-footer site-rail-offset relative overflow-hidden bg-void text-paper">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-paper/[0.02] to-transparent" />

      <div className="relative border-t border-paper/10 px-5 py-12 md:px-10 md:py-16">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-24">
            <div className="lg:max-w-md">
              <Logo
                href="/"
                variant="outline"
                className="h-12 transition-opacity hover:opacity-80 md:h-14"
              />
              <p className="mt-4 text-base leading-relaxed text-paper/80 md:text-lg">
                Have a dream? Let's bring it to life!
              </p>
              <p className="mt-1 text-sm leading-7 text-muted">
                {site.tagline}
              </p>
              <p className="mt-4 text-xs leading-6 text-paper/70">
                1609, Lotus Link Square, Near D. N. Nagar metro station, D. N. Nagar, Andheri west<br />
                Mumbai - 400058
              </p>
            </div>

            <div className="flex flex-col gap-10 sm:flex-row sm:gap-16 lg:gap-20">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-paper/50">
                  Navigation
                </p>
                <nav className="flex flex-col gap-2">
                  {site.nav.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group relative w-fit text-sm text-paper/80 transition-colors hover:text-paper"
                      onMouseEnter={() => setHoveredLink(item.href)}
                      onMouseLeave={() => setHoveredLink(null)}
                    >
                      <span className="relative">
                        {item.label}
                        <span
                          className={`absolute -bottom-0.5 left-0 h-px bg-paper transition-all duration-300 ${
                            hoveredLink === item.href ? "w-full" : "w-0"
                          }`}
                        />
                      </span>
                    </Link>
                  ))}
                  <Link
                    href="/contact/"
                    className="group relative w-fit text-sm text-paper/80 transition-colors hover:text-paper"
                    onMouseEnter={() => setHoveredLink("/contact")}
                    onMouseLeave={() => setHoveredLink(null)}
                  >
                    <span className="relative">
                      Contact
                      <span
                        className={`absolute -bottom-0.5 left-0 h-px bg-paper transition-all duration-300 ${
                          hoveredLink === "/contact" ? "w-full" : "w-0"
                        }`}
                      />
                    </span>
                  </Link>
                </nav>
              </div>

              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-paper/50">
                  Connect
                </p>
                <div className="space-y-2">
                  <a
                    href={`mailto:${site.email}`}
                    className="block text-sm text-paper/80 transition-colors hover:text-paper"
                  >
                    {site.email}
                  </a>
                  <p className="text-sm text-muted">{site.locationLabel}</p>

                  <div className="flex gap-3 pt-2">
                    {socialLinks.map((social) => {
                      const Icon =
                        social.name === "LinkedIn" ? FaLinkedin : FaInstagram;
                      return (
                        <a
                          key={social.name}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-paper/20 text-paper/70 transition-all hover:border-paper/40 hover:bg-paper/5 hover:text-paper hover:scale-110"
                          aria-label={social.name}
                        >
                          <Icon size={16} />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-paper/10 pt-6">
            <p className="text-center text-xs text-muted sm:text-left">
              © {new Date().getFullYear()} {site.legalName}. All rights
              reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
