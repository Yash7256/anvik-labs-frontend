import { useCallback, useEffect, useId, useRef, useState } from 'react'
import {
  ArrowUpRight,
  ChevronDown,
  Code2,
  HeartHandshake,
  Menu,
  PenTool,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import SignatureCtaButton from './SignatureCtaButton'
import './Navbar.css'

/** Sections that drive the active state in the primary navigation. */
const NAV_SECTIONS = ['how-we-work', 'services', 'faqs']

const SERVICE_ITEMS = [
  {
    id: 'design',
    label: 'Detailed Design',
    description: 'UI and UX made with care',
    href: '#services',
    icon: PenTool,
  },
  {
    id: 'code',
    label: 'Fast, Scalable Code',
    description: 'Built with the latest tech',
    href: '#services',
    icon: Code2,
  },
  {
    id: 'seo',
    label: 'SEO, AEO and GEO',
    description: 'Found by Google and AI tools',
    href: '#services',
    icon: Search,
  },
  {
    id: 'ai',
    label: 'AI for Your Business',
    description: 'Smart features for your services',
    href: '#services',
    icon: Sparkles,
  },
  {
    id: 'aftercare',
    label: '6 Months Free Aftercare',
    description: 'Fixes, updates, and support',
    href: '#services',
    icon: HeartHandshake,
  },
]

const PRIMARY_LINKS = [
  { label: 'How we work', href: '#how-we-work', section: 'how-we-work' },
  { label: 'FAQs', href: '#faqs', section: 'faqs' },
]

function scrollToTop() {
  if (typeof window.scrollTo !== 'function') return
  const reducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  try {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
  } catch {
    window.scrollTo(0, 0)
  }
}

function useActiveSection() {
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const marker = window.innerHeight * 0.4
      let next = ''

      for (const id of NAV_SECTIONS) {
        const element = document.getElementById(id)
        if (!element) continue
        const rect = element.getBoundingClientRect()
        if (rect.top <= marker && rect.bottom > marker) {
          next = id
          break
        }
      }

      setActiveSection((current) => (current === next ? current : next))
    }

    const schedule = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return [activeSection, setActiveSection]
}

export default function Navbar() {
  const [activeSection, setActiveSection] = useActiveSection()
  const [openMenu, setOpenMenu] = useState(null)
  const servicesOpen = openMenu === 'services'
  const mobileOpen = openMenu === 'mobile'
  const anyMenuOpen = servicesOpen || mobileOpen

  const containerRef = useRef(null)
  const servicesWrapperRef = useRef(null)
  const servicesTriggerRef = useRef(null)
  const dropdownRef = useRef(null)
  const mobileToggleRef = useRef(null)

  const servicesMenuId = useId()
  const mobileMenuId = useId()

  const closeMenus = useCallback(() => {
    setOpenMenu(null)
  }, [])

  // Dismiss menus on outside pointer click.
  useEffect(() => {
    if (!anyMenuOpen) return
    const handlePointerDown = (event) => {
      const target = event.target
      if (!(target instanceof Node)) return
      if (servicesOpen && !servicesWrapperRef.current?.contains(target)) {
        setOpenMenu(null)
      }
      if (mobileOpen && !containerRef.current?.contains(target)) {
        setOpenMenu(null)
      }
    }
    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [anyMenuOpen, servicesOpen, mobileOpen])

  // Dismiss menus on Escape and restore focus to the active trigger.
  useEffect(() => {
    if (!anyMenuOpen) return
    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return
      if (servicesOpen) {
        setOpenMenu(null)
        servicesTriggerRef.current?.focus()
      } else if (mobileOpen) {
        setOpenMenu(null)
        mobileToggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [anyMenuOpen, servicesOpen, mobileOpen])

  const focusDropdownItem = (index) => {
    const links = dropdownRef.current?.querySelectorAll('a[role="menuitem"]')
    if (!links || links.length === 0) return
    const wrapped = (index + links.length) % links.length
    links[wrapped]?.focus()
  }

  const openServicesMenu = (focusIndex) => {
    setOpenMenu('services')
    window.requestAnimationFrame(() => focusDropdownItem(focusIndex))
  }

  const handleServicesTriggerKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      openServicesMenu(0)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      openServicesMenu(SERVICE_ITEMS.length - 1)
    }
  }

  const handleDropdownKeyDown = (event) => {
    const links = Array.from(
      dropdownRef.current?.querySelectorAll('a[role="menuitem"]') ?? [],
    )
    if (links.length === 0) return
    const currentIndex = links.indexOf(document.activeElement)

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      focusDropdownItem(currentIndex === -1 ? 0 : currentIndex + 1)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      focusDropdownItem(currentIndex === -1 ? links.length - 1 : currentIndex - 1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      focusDropdownItem(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      focusDropdownItem(links.length - 1)
    }
  }

  const handleLogoClick = (event) => {
    event.preventDefault()
    closeMenus()
    scrollToTop()
  }

  const handleNavClick = (section) => {
    closeMenus()
    if (section) setActiveSection(section)
  }

  return (
    <>
      {anyMenuOpen ? (
        <div
          className="al-navbar-backdrop"
          aria-hidden="true"
          data-testid="navbar-backdrop"
          onClick={closeMenus}
        />
      ) : null}

      <header className="al-navbar-header">
        <div ref={containerRef} className="al-navbar-container">
          <nav aria-label="Primary" className="al-navbar-bar">
            {/* LEFT SECTION: rounded pill with wordmark + Studio badge */}
            <div className="al-navbar-left-pill">
              <a
                href="#top"
                onClick={handleLogoClick}
                className="al-navbar-logo-link"
                aria-label="Anvik Labs, back to top"
              >
                <span className="al-navbar-wordmark">
                  Anvik Labs<span className="al-navbar-wordmark-dot">.</span>
                </span>
              </a>
              <span className="al-navbar-badge">Studio</span>
            </div>

            {/* CENTER SECTION: dominant asymmetric tapered panel */}
            <div className="al-navbar-center-panel">
              <div ref={servicesWrapperRef} className="al-navbar-item-wrap">
                <button
                  ref={servicesTriggerRef}
                  type="button"
                  className="al-navbar-link"
                  aria-expanded={servicesOpen}
                  aria-haspopup="menu"
                  aria-controls={servicesMenuId}
                  data-active={activeSection === 'services' ? 'true' : undefined}
                  onClick={() =>
                    setOpenMenu((current) => (current === 'services' ? null : 'services'))
                  }
                  onKeyDown={handleServicesTriggerKeyDown}
                >
                  {activeSection === 'services' ? (
                    <span className="al-navbar-link-dot" aria-hidden="true" />
                  ) : null}
                  <span>Services</span>
                  <ChevronDown className="al-navbar-chevron" strokeWidth={1.9} aria-hidden="true" />
                </button>

                {servicesOpen ? (
                  <div
                    ref={dropdownRef}
                    id={servicesMenuId}
                    role="menu"
                    aria-label="Services"
                    className="al-navbar-dropdown"
                    onKeyDown={handleDropdownKeyDown}
                  >
                    <div className="al-navbar-dropdown-label">What we do</div>
                    <div className="al-navbar-dropdown-list">
                      {SERVICE_ITEMS.map((item) => {
                        const Icon = item.icon
                        return (
                          <a
                            key={item.id}
                            href={item.href}
                            role="menuitem"
                            onClick={() => handleNavClick('services')}
                            className="al-navbar-studio-item"
                          >
                            <span className="al-navbar-studio-icon" aria-hidden="true">
                              <Icon size={17} strokeWidth={1.8} />
                            </span>
                            <span className="al-navbar-studio-copy">
                              <span className="al-navbar-studio-title">{item.label}</span>
                              <span className="al-navbar-studio-desc">{item.description}</span>
                            </span>
                            <ArrowUpRight
                              className="al-navbar-studio-arrow"
                              strokeWidth={1.8}
                              aria-hidden="true"
                            />
                          </a>
                        )
                      })}
                    </div>
                  </div>
                ) : null}
              </div>

              {PRIMARY_LINKS.map((item) => {
                const isActive = activeSection === item.section
                return (
                  <div key={item.label} className="al-navbar-item-wrap">
                    <span className="al-navbar-center-divider" aria-hidden="true" />
                    <a
                      href={item.href}
                      onClick={() => handleNavClick(item.section)}
                      data-active={isActive ? 'true' : undefined}
                      aria-current={isActive ? 'location' : undefined}
                      className="al-navbar-link"
                    >
                      {isActive ? <span className="al-navbar-link-dot" aria-hidden="true" /> : null}
                      <span>{item.label}</span>
                    </a>
                  </div>
                )
              })}
            </div>

            {/* RIGHT SECTION: Signature Split CTA + mobile menu trigger */}
            <div className="al-navbar-right-group">
              <SignatureCtaButton
                label="Book a free call"
                href="#contact"
                className="al-navbar-cta"
                onClick={closeMenus}
              />

              <button
                ref={mobileToggleRef}
                type="button"
                className="al-navbar-mobile-toggle"
                aria-expanded={mobileOpen}
                aria-controls={mobileMenuId}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                onClick={() =>
                  setOpenMenu((current) => (current === 'mobile' ? null : 'mobile'))
                }
              >
                {mobileOpen ? (
                  <X size={19} strokeWidth={1.9} aria-hidden="true" />
                ) : (
                  <Menu size={19} strokeWidth={1.9} aria-hidden="true" />
                )}
              </button>
            </div>
          </nav>

          {/* Accessible compact mobile menu */}
          {mobileOpen ? (
            <div
              id={mobileMenuId}
              role="region"
              aria-label="Mobile navigation"
              className="al-navbar-mobile-panel"
            >
              <div className="al-navbar-mobile-section-label">Services</div>
              <div className="al-navbar-mobile-group">
                {SERVICE_ITEMS.map((item) => {
                  const Icon = item.icon
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={() => handleNavClick('services')}
                      className="al-navbar-studio-item"
                    >
                      <span className="al-navbar-studio-icon" aria-hidden="true">
                        <Icon size={17} strokeWidth={1.8} />
                      </span>
                      <span className="al-navbar-studio-copy">
                        <span className="al-navbar-studio-title">{item.label}</span>
                        <span className="al-navbar-studio-desc">{item.description}</span>
                      </span>
                      <ArrowUpRight
                        className="al-navbar-studio-arrow"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </a>
                  )
                })}
              </div>

              <div className="al-navbar-mobile-divider" aria-hidden="true" />

              <div className="al-navbar-mobile-group">
                {PRIMARY_LINKS.map((item) => {
                  const isActive = activeSection === item.section
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => handleNavClick(item.section)}
                      data-active={isActive ? 'true' : undefined}
                      aria-current={isActive ? 'location' : undefined}
                      className="al-navbar-mobile-link"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight
                        size={15}
                        strokeWidth={1.8}
                        className="al-navbar-mobile-arrow"
                        aria-hidden="true"
                      />
                    </a>
                  )
                })}
              </div>
            </div>
          ) : null}
        </div>
      </header>
    </>
  )
}
