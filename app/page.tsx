"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, type MotionStyle } from "framer-motion";
import {
  BookOpenCheck,
  Building2,
  GraduationCap,
  LineChart,
  MonitorSmartphone,
  Play,
  ShieldCheck,
  Users2,
  Brain,
  Database,
  Code2,
  BarChart3,
} from "lucide-react";

const stats = [
  {
    label: "Data Points Processed",
    value: "10B+",
    detail: "real-time analytics",
  },
  {
    label: "AI Models Deployed",
    value: "50+",
    detail: "enterprise solutions",
  },
  { label: "Client ROI", value: "300%", detail: "average growth" },
];

const features = [
  {
    icon: BarChart3,
    title: "Capital Market Analysis",
    description:
      "Advanced predictive modeling and sentiment analysis for smarter investment decisions.",
    accent: "FinTech",
  },
  {
    icon: Brain,
    title: "AI Agents & Strategy",
    description:
      "Strategic consulting to integrate artificial intelligence into your core business workflows.",
    accent: "Consulting",
  },
  {
    icon: Code2,
    title: "AI Product Development",
    description:
      "End-to-end development of custom AI solutions, from concept to deployment.",
    accent: "Development",
  },
  {
    icon: Database,
    title: "Data Infrastructure",
    description:
      "Robust data pipelines and warehousing solutions to power your AI initiatives.",
    accent: "Infrastructure",
  },
];

const onboarding = [
  {
    title: "Discovery & Strategy",
    detail: "We analyze your data landscape and identify high-impact AI opportunities.",
    timeline: "Phase 1",
  },
  {
    title: "Development & Modeling",
    detail: "Our team builds and trains custom models tailored to your specific needs.",
    timeline: "Phase 2",
  },
  {
    title: "Deployment & Scaling",
    detail: "Seamless integration into your production environment with ongoing support.",
    timeline: "Phase 3",
  },
];

type FloatingShape = {
  type: "circle" | "triangle" | "square" | "dot";
  size: number;
  x: string;
  y: string;
  color: string;
  duration?: number;
  delay?: number;
  motion?: {
    x?: number[];
    y?: number[];
    rotate?: number[];
  };
};

const floatingShapes: FloatingShape[] = [
  {
    type: "circle",
    size: 28,
    x: "8%",
    y: "18%",
    color: "#ffffff",
    duration: 9,
    delay: 0,
    motion: {
      x: [0, 16, -12, 8],
      y: [0, -20, 12, -10],
      rotate: [0, 12, -8, 4],
    },
  },
  {
    type: "triangle",
    size: 34,
    x: "78%",
    y: "22%",
    color: "#d9d9d9",
    duration: 8,
    delay: 0.2,
    motion: {
      x: [0, -14, 9, -6],
      y: [0, 10, -18, 12],
      rotate: [0, -10, 6, -4],
    },
  },
  {
    type: "square",
    size: 26,
    x: "60%",
    y: "58%",
    color: "#ffffff",
    duration: 7.2,
    delay: 0.35,
    motion: {
      x: [0, 18, -8, 10],
      y: [0, -12, 7, -9],
      rotate: [0, 18, -14, 6],
    },
  },
  {
    type: "circle",
    size: 22,
    x: "34%",
    y: "72%",
    color: "#ffffff",
    duration: 8.5,
    delay: 0.5,
    motion: {
      x: [0, -20, 14, -10],
      y: [0, 14, -16, 8],
      rotate: [0, -15, 9, -6],
    },
  },
  {
    type: "triangle",
    size: 30,
    x: "18%",
    y: "60%",
    color: "#000000",
    duration: 7,
    delay: 0.65,
    motion: {
      x: [0, 12, -18, 9],
      y: [0, -16, 10, -8],
      rotate: [0, 16, -12, 4],
    },
  },
  {
    type: "square",
    size: 24,
    x: "50%",
    y: "28%",
    color: "#d9d9d9",
    duration: 8.8,
    delay: 0.8,
    motion: {
      x: [0, -12, 20, -8],
      y: [0, 18, -14, 9],
      rotate: [0, -20, 10, -6],
    },
  },
  {
    type: "dot",
    size: 12,
    x: "86%",
    y: "48%",
    color: "#ffffff",
    duration: 6.2,
    delay: 0.95,
    motion: {
      x: [0, 10, -6, 4],
      y: [0, -8, 6, -4],
    },
  },
  {
    type: "dot",
    size: 10,
    x: "42%",
    y: "40%",
    color: "#000000",
    duration: 6.5,
    delay: 1.15,
    motion: {
      x: [0, -10, 12, -6],
      y: [0, 6, -10, 4],
    },
  },
  {
    type: "triangle",
    size: 24,
    x: "68%",
    y: "40%",
    color: "#ffffff",
    duration: 7.8,
    delay: 1.3,
    motion: {
      x: [0, 16, -10, 12],
      y: [0, -14, 18, -12],
      rotate: [0, 20, -18, 10],
    },
  },
  {
    type: "dot",
    size: 14,
    x: "24%",
    y: "46%",
    color: "#d9d9d9",
    duration: 6.8,
    delay: 1.45,
    motion: {
      x: [0, 8, -12, 6],
      y: [0, -10, 14, -6],
    },
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0 },
};

const navLinks = [
  { label: "Services", href: "#features" },
  { label: "About", href: "/ourstory" },
];

const productLinks = [
  { label: "Capital Market AI", href: "#" },
  { label: "Enterprise Data", href: "#" },
  { label: "Custom Solutions", href: "#" },
];

const companyLinks = [
  { label: "Our Story", href: "/ourstory" },
  { label: "Careers", href: "#careers" },
  { label: "Contact", href: "#register" },
];

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProductOpen, setIsProductOpen] = useState(false);
  const [isCompanyOpen, setIsCompanyOpen] = useState(false);

  return (
    <div className="page-shell relative min-h-screen overflow-hidden bg-black text-white">
      <div className="hero-gradient" aria-hidden />
      <header className="glass-nav fixed top-3 left-3 right-3 z-30 mx-auto w-auto max-w-6xl px-3 py-1.5 sm:px-6 md:inset-x-0 md:top-6 md:px-8 md:py-1.5">
        <div className="flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 sm:gap-3">
            <Image
              className="rounded-xl"
              src="/logo.png"
              alt="PortMi logo"
              width={48}
              height={48}
              priority
            />
            <div>
              <p className="text-sm font-semibold text-white sm:text-base">PortMi</p>
            </div>
          </div>
          <nav className="hidden items-center gap-5 lg:flex">
            <div 
              className="nav-dropdown"
              onMouseEnter={() => setIsProductOpen(true)}
              onMouseLeave={() => setIsProductOpen(false)}
            >
              <button className="nav-link nav-dropdown-trigger">
                Products
                <svg 
                  className={`dropdown-arrow ${isProductOpen ? 'open' : ''}`}
                  width="12" 
                  height="12" 
                  viewBox="0 0 12 12" 
                  fill="none"
                >
                  <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
              {isProductOpen && (
                <div className="nav-dropdown-menu">
                  {productLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="nav-dropdown-link"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="nav-link"
              >
                {link.label}
              </a>
            ))}
            <div 
              className="nav-dropdown"
              onMouseEnter={() => setIsCompanyOpen(true)}
              onMouseLeave={() => setIsCompanyOpen(false)}
            >
              <button className="nav-link nav-dropdown-trigger">
                Company
                <svg 
                  className={`dropdown-arrow ${isCompanyOpen ? 'open' : ''}`}
                  width="12" 
                  height="12" 
                  viewBox="0 0 12 12" 
                  fill="none"
                >
                  <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
              {isCompanyOpen && (
                <div className="nav-dropdown-menu">
                  {companyLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="nav-dropdown-link"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </nav>
          <div className="flex items-center gap-3">
            <div className="lg:hidden">
              <button
                type="button"
                className="nav-toggle"
                onClick={() => setIsMenuOpen((prev) => !prev)}
                aria-expanded={isMenuOpen}
                aria-label="Toggle navigation menu"
              >
                <span className="sr-only">Toggle menu</span>
                <span aria-hidden className={`hamburger ${isMenuOpen ? "is-open" : ""}`} />
              </button>
            </div>
            <div className="hidden items-center gap-3 lg:flex">
              <a className="btn-ghost" href="#register">
                Contact Sales
              </a>
              <a
                className="btn-accent"
                href="#"
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
        <div
          className={`mobile-menu w-full lg:hidden ${isMenuOpen ? "open" : ""}`}
          aria-hidden={!isMenuOpen}
        >
          <div className="space-y-4">
             <div className="mobile-dropdown">
              <button
                className="nav-link block w-full text-left"
                onClick={() => setIsProductOpen(!isProductOpen)}
              >
                <span className="flex items-center justify-between">
                  Products
                  <svg 
                    className={`dropdown-arrow ${isProductOpen ? 'open' : ''}`}
                    width="12" 
                    height="12" 
                    viewBox="0 0 12 12" 
                    fill="none"
                  >
                    <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </span>
              </button>
              {isProductOpen && (
                <div className="mobile-dropdown-menu">
                  {productLinks.map((link) => (
                    <a
                      key={`mobile-${link.label}`}
                      href={link.href}
                      className="nav-dropdown-link block"
                      onClick={() => {
                        setIsMenuOpen(false);
                        setIsProductOpen(false);
                      }}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
            {navLinks.map((link) => (
              <a
                key={`mobile-${link.label}`}
                href={link.href}
                className="nav-link block"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="mobile-dropdown">
              <button
                className="nav-link block w-full text-left"
                onClick={() => setIsCompanyOpen(!isCompanyOpen)}
              >
                <span className="flex items-center justify-between">
                  Company
                  <svg 
                    className={`dropdown-arrow ${isCompanyOpen ? 'open' : ''}`}
                    width="12" 
                    height="12" 
                    viewBox="0 0 12 12" 
                    fill="none"
                  >
                    <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </span>
              </button>
              {isCompanyOpen && (
                <div className="mobile-dropdown-menu">
                  {companyLinks.map((link) => (
                    <a
                      key={`mobile-${link.label}`}
                      href={link.href}
                      className="nav-dropdown-link block"
                      onClick={() => {
                        setIsMenuOpen(false);
                        setIsCompanyOpen(false);
                      }}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
            <a className="btn-ghost block text-center" href="#register" onClick={() => setIsMenuOpen(false)}>
              Contact Sales
            </a>
            <a
              className="btn-accent block text-center"
              href="#"
              onClick={() => setIsMenuOpen(false)}
            >
              Get Started
            </a>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-6xl px-6 pb-16 pt-20 md:px-10 md:pt-24 lg:px-12">
        <main className="mt-4 space-y-24 md:mt-6">
          <section className="hero-section relative grid overflow-hidden gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="shape-layer" aria-hidden>
              {floatingShapes.map((shape, index) => {
                const baseStyle: MotionStyle & { "--shape-size"?: string } = {
                  left: shape.x,
                  top: shape.y,
                  color: shape.color,
                };

                if (shape.type !== "triangle") {
                  baseStyle["--shape-size"] = `${shape.size}px`;
                } else {
                  baseStyle.width = shape.size;
                  baseStyle.height = shape.size;
                }

                const animateConfig = {
                  x: shape.motion?.x ?? [0, 14, -10, 6],
                  y: shape.motion?.y ?? [0, -12, 8, -6],
                  rotate: shape.motion?.rotate,
                  opacity: [0.2, 0.85, 0.45],
                };

                if (!animateConfig.rotate) {
                  delete animateConfig.rotate;
                }

                const transitionConfig = {
                  duration: shape.duration ?? 8 + index * 0.2,
                  repeat: Infinity,
                  repeatType: "mirror" as const,
                  ease: "easeInOut" as const,
                  delay: shape.delay ?? 0,
                };

                if (shape.type === "triangle") {
                  return (
                    <motion.svg
                      key={`${shape.type}-${index}`}
                      className="floating-triangle"
                      style={baseStyle}
                      viewBox="0 0 100 100"
                      initial={{ opacity: 0 }}
                      animate={animateConfig}
                      transition={transitionConfig}
                    >
                      <polygon points="50 5, 5 95, 95 95" />
                    </motion.svg>
                  );
                }

                return (
                  <motion.span
                    key={`${shape.type}-${index}`}
                    className={`floating-shape floating-shape--${shape.type}`}
                    style={baseStyle}
                    initial={{ opacity: 0 }}
                    animate={animateConfig}
                    transition={transitionConfig}
                  />
                );
              })}
            </div>
            <div className="hero-content relative z-[1] space-y-10">
              <motion.p
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2 text-sm font-semibold uppercase tracking-[0.3em] text-white"
                initial="hidden"
                animate="show"
                variants={fadeUp}
                transition={{ duration: 0.7 }}
              >
                AI & Data Company
              </motion.p>
              <motion.h1
                className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-5xl"
                initial="hidden"
                animate="show"
                variants={fadeUp}
                transition={{ duration: 0.8, delay: 0.1 }}
              >
                Transforming businesses with intelligent data solutions.
              </motion.h1>
              <motion.p
                className="text-lg text-white/80 sm:text-xl"
                initial="hidden"
                animate="show"
                variants={fadeUp}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                PortMi empowers organizations to leverage the power of AI and Big Data. 
                From capital market analysis to custom AI product development, we build 
                the future of intelligent enterprise.
              </motion.p>
              <motion.ul
                className="grid gap-4 text-base text-white/90 sm:grid-cols-2"
                initial="hidden"
                animate="show"
                variants={fadeUp}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <li className="feature-pill">Advanced Market Analytics</li>
                <li className="feature-pill">Custom AI Agents</li>
                <li className="feature-pill">Product Development</li>
                <li className="feature-pill">Data Infrastructure</li>
              </motion.ul>
              <motion.div
                className="flex flex-col sm:flex-row gap-4"
                initial="hidden"
                animate="show"
                variants={fadeUp}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <a className="btn-primary" href="#register">
                  Book a consultation
                  <Building2 size={18} />
                </a>
                <a className="btn-secondary" href="#features">
                  Explore Products
                  <Play size={18} fill="currentColor" />
                </a>
              </motion.div>
            </div>

            <div className="hero-phones phone-mockup-container relative z-[1]">
              <div className="phone-mockup phone-back">
                <Image
                  src="/phoneui1.png"
                  alt="PortMi Interface"
                  width={400}
                  height={810}
                  className="phone-image grayscale"
                  priority
                />
              </div>
              <div className="phone-mockup phone-front">
                <Image
                  src="/phoneui.png"
                  alt="PortMi Interface"
                  width={400}
                  height={810}
                  className="phone-image grayscale"
                  priority
                />
              </div>
            </div>
          </section>

          <section className="space-y-10">
            <div className="grid gap-6 sm:grid-cols-3">
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  className="stat-card"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7 }}
                >
                  <p className="text-3xl font-semibold text-white">{stat.value}</p>
                  <p className="text-sm font-medium text-white">{stat.label}</p>
                  <p className="text-xs uppercase tracking-wider text-white/70">
                    {stat.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>

          <section id="features" className="space-y-10">
            <motion.div
              className="space-y-4"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              variants={fadeUp}
            >
              <p className="eyebrow">Our Expertise</p>
              <h2 className="section-title">
                Cutting-edge solutions for the data-driven era
              </h2>
              <p className="section-copy">
                We combine deep industry knowledge with state-of-the-art AI technology to 
                deliver products that drive real business value.
              </p>
            </motion.div>
            <div className="grid gap-6 md:grid-cols-2">
              {features.map((feature) => (
                <motion.div
                  key={feature.title}
                  className="feature-card"
                  whileHover={{ y: -6 }}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                  variants={fadeUp}
                >
                  <div className="icon-shell">
                    <feature.icon size={28} />
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm uppercase tracking-[0.25em] text-white/50">
                      {feature.accent}
                    </p>
                    <h3 className="text-2xl font-semibold text-white">{feature.title}</h3>
                    <p className="text-base text-white/70">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="journey-card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="eyebrow">Data Intelligence</p>
                  <h2 className="section-title">Insights that drive action</h2>
                </div>
                <LineChart className="text-white" size={38} />
              </div>
              <p className="section-copy">
                Our dashboards provide real-time visibility into market trends and operational KPIs. 
                Make decisions with confidence, backed by predictive analytics and robust data models.
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="stat-card">
                  <p className="text-4xl font-semibold text-white">24/7</p>
                  <p className="text-white/60">Real-time monitoring</p>
                </div>
                <div className="stat-card">
                  <p className="text-4xl font-semibold text-white">99%</p>
                  <p className="text-white/60">Accuracy in predictions</p>
                </div>
              </div>
            </div>
            <div className="journey-card">
              <p className="eyebrow">Our Process</p>
              <h2 className="section-title">From Concept to Reality</h2>
              <div className="mt-6 space-y-6">
                {onboarding.map((step) => (
                  <div key={step.title} className="onboarding-step">
                    <div>
                      <p className="text-xs uppercase tracking-[0.5em] text-white/50">
                        {step.timeline}
                      </p>
                      <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                      <p className="text-sm text-white/70">{step.detail}</p>
                    </div>
                    <BookOpenCheck className="text-white" size={36} />
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="register" className="register-card">
            <div>
              <p className="eyebrow">Get Started</p>
              <h2 className="section-title">Partner with PortMi today</h2>
              <ul className="mt-4 space-y-2 text-white/75">
                <li>➊ Schedule a discovery call with our AI experts.</li>
                <li>➋ We define the scope and strategy for your data needs.</li>
                <li>➌ Launch your custom AI solution.</li>
              </ul>
            </div>
            <div className="space-y-4">
              <a className="btn-primary w-full text-center" href="mailto:contact@portmi.ai">
                Contact our Team
              </a>
              <a
                className="btn-secondary w-full text-center"
                href="#"
              >
                Schedule a Demo
              </a>
              <p className="text-sm text-white/60">
                 Reach out to us directly for enterprise inquiries.
              </p>
            </div>
          </section>
        </main>

        <footer className="mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/60">
          <p>© {new Date().getFullYear()} PortMi. All rights reserved.</p>
          <div className="flex gap-4">
            <a className="underline-offset-4 hover:underline" href="#features">
              Platform overview
            </a>
            <a className="underline-offset-4 hover:underline" href="#register">
              Register organization
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
