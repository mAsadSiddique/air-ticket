import { Link, useLocation, useNavigate } from "react-router-dom"
import { Mail, MapPin, Phone } from "lucide-react"

const SUPPORT_PHONE = "0203 400 8444"

import { scrollToSection } from "@/lib/utils"
import {
  FOOTER_ATOL_TEXT,
  FOOTER_BOTTOM_AGENCY_NOTE,
  FOOTER_BOTTOM_COPYRIGHT,
  FOOTER_DISCLAIMER_TEXT,
} from "@/content/disclaimer"
const LINK_COLUMNS = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "#top" },
      { label: "Destinations", href: "#destinations" },
      { label: "Features", href: "#features" },
      { label: "Reviews", href: "#testimonials" },
      { label: "About Us", href: "/about" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of Service", href: "/terms" },
      { label: "Privacy Policy", href: "#" },
      { label: "Cookie Policy", href: "/cookie-policy" },
      { label: "Disclaimer", href: "/disclaimer" },
      { label: "Accessibility", href: "#" },
    ],
  },
] as const

function FooterLink({
  href,
  children,
  className,
}: {
  href: string
  children: React.ReactNode
  className?: string
}) {
  const navigate = useNavigate()
  const location = useLocation()
  const isHash = href.startsWith("#") && href.length > 1
  const isRoute = href.startsWith("/")

  if (isRoute) {
    return (
      <Link
        to={href}
        className={className}
        onClick={() => {
          if (location.pathname === href) {
            window.scrollTo({ top: 0, behavior: "smooth" })
          }
        }}
      >
        {children}
      </Link>
    )
  }

  const sectionId = isHash ? href.slice(1) : ""

  return (
    <a
      href={href}
      onClick={
        isHash
          ? (e) => {
              e.preventDefault()
              if (location.pathname === "/") {
                scrollToSection(sectionId)
              } else {
                navigate(`/${href}`)
              }
            }
          : undefined
      }
      className={className}
    >
      {children}
    </a>
  )
}

export function Footer() {
  const location = useLocation()
  const year = new Date().getFullYear()

  return (
    <footer
      id="footer"
      className="scroll-mt-32 border-t border-border bg-muted/30 lg:scroll-mt-36"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-5">
            <Link
              to="/"
              onClick={(e) => {
                if (location.pathname === "/") {
                  e.preventDefault()
                  scrollToSection("top")
                } else {
                  window.scrollTo({ top: 0, left: 0 })
                }
              }}
              className="inline-flex items-center"
              aria-label="Flight Air home"
            >
              <img
                src="/logo.svg"
                alt="Flight Air"
                className="h-9 w-auto sm:h-11"
              />
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              {FOOTER_DISCLAIMER_TEXT}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <a
                href="https://www.caa.co.uk/atol-protection/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center"
                aria-label="ATOL Protected 74904"
              >
                <img
                  src="/atol-logo.jpg"
                  alt="ATOL Protected 74904"
                  className="h-14 w-14 object-contain sm:h-16 sm:w-16"
                />
              </a>
              <img
                src="/iata-logo.jpg"
                alt="IATA Accredited Agent"
                className="h-12 w-auto object-contain sm:h-14"
              />
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-4 lg:gap-10">
            {LINK_COLUMNS.map((col) => (
              <div key={col.title}>
                <h4 className="text-xs font-bold uppercase tracking-wider text-foreground/70">
                  {col.title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <FooterLink
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </FooterLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact */}
          <div className="md:col-span-2 lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-foreground/70">
              Stay in the loop
            </h4>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>13 Station Road London, SE25 5AH</span>
              </li>
              <li>
                <a
                  href="tel:+442035230106"
                  className="inline-flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Phone className="size-4 shrink-0 text-primary" />
                  {SUPPORT_PHONE}
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@getaticket.co.uk"
                  className="inline-flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Mail className="size-4 shrink-0 text-primary" />
                  info@getaticket.co.uk
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 space-y-4 border-t border-border pt-6">
          <p className="text-center text-xs font-medium text-foreground/80">
            {FOOTER_BOTTOM_COPYRIGHT(year)}
          </p>
          <p className="mx-auto max-w-3xl text-center text-xs leading-relaxed text-muted-foreground">
            {FOOTER_BOTTOM_AGENCY_NOTE}
          </p>
          <p className="text-justify text-[11px] leading-relaxed text-muted-foreground sm:text-xs">
            {FOOTER_ATOL_TEXT.split("www.caa.co.uk").map((part, i, arr) =>
              i < arr.length - 1 ? (
                <span key={i}>
                  {part}
                  <a
                    href="https://www.caa.co.uk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-primary underline-offset-2 hover:underline"
                  >
                    www.caa.co.uk
                  </a>
                </span>
              ) : (
                <span key={i}>{part}</span>
              )
            )}
          </p>
        </div>
      </div>
    </footer>
  )
}
