"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight02Icon,
  Calendar03Icon,
  Cancel01Icon,
  InstagramIcon,
  Linkedin01Icon,
  Mail01Icon,
  Menu01Icon,
} from "@hugeicons/core-free-icons";

const NAV_LINKS = [
  { label: "HOME", href: "/" },
  { label: "WORK", href: "/work" },
  { label: "SERVICES", href: "/services" },
  { label: "BLOG", href: "/blogs" },
  { label: "ABOUT", href: "/about" },
  { label: "CONTACT", href: "/contact" },
];

interface NavbarProps {
  isLightBg?: boolean;
  hideLogo?: boolean;
}

export default function Navbar({
  isLightBg = false,
  hideLogo = false,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatName, setChatName] = useState("");
  const [chatEmail, setChatEmail] = useState("");
  const [chatMessage, setChatMessage] = useState("");
  const [chatHoneypot, setChatHoneypot] = useState("");
  const [chatSubmitting, setChatSubmitting] = useState(false);
  const [chatError, setChatError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      setCurrentTime(
        new Intl.DateTimeFormat("en-US", {
          hour: "numeric",
          minute: "2-digit",
        }).format(new Date()),
      );
    };

    updateClock();
    const timer = setInterval(updateClock, 30_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-4 py-4 sm:px-6 sm:py-5">
        <div className="relative mx-auto flex w-full max-w-[1440px] items-center justify-between">
          {/* Left: DNC Logo */}
          <Link
            href="/"
            data-navbar-logo="true"
            aria-label="DesignnCode Home"
            className={`inline-flex items-center select-none transition-opacity duration-150 ${
              hideLogo
                ? "pointer-events-none opacity-0"
                : "pointer-events-auto opacity-100"
            }`}
          >
            <Image
              src="/DNC%20logo.svg"
              alt="DesignnCode"
              width={255}
              height={76}
              unoptimized
              className={`h-9 w-auto transition-all duration-300 sm:h-11 ${
                isLightBg ? "brightness-0" : "brightness-0 invert"
              }`}
            />
          </Link>

          {/* Center (Desktop) / Right (Mobile): Dark Menu Pill */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-label="Open menu"
            className={`inline-flex cursor-pointer items-center gap-3.5 rounded-xl bg-[#1C1E20]/95 px-[18px] py-3 text-white shadow-[0_10px_28px_rgba(15,23,42,0.18)] backdrop-blur-md transition-all duration-300 ease-out hover:bg-[#111315] active:scale-[0.98] lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:gap-4 ${
              menuOpen
                ? "pointer-events-none scale-95 opacity-0"
                : "pointer-events-auto scale-100 opacity-100"
            }`}
          >
            <span className="text-[13px] font-semibold tracking-[0.06em] uppercase sm:text-[14px]">
              MENU
            </span>
            <span aria-hidden="true" className="h-3.5 w-px bg-white/30" />
            <span className="hidden text-[15px] font-normal tracking-tight text-white/55 whitespace-nowrap lg:inline">
              crafting bold ideas for Q2 &apos;26
            </span>
            <HugeiconsIcon
              icon={Menu01Icon}
              size={18}
              strokeWidth={2}
              className="text-white"
            />
          </button>

          {/* Right (Desktop only): "Have a chat" CTA Pill (white on sky -> black on white) */}
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setChatOpen(true);
            }}
            className={`group pointer-events-auto hidden cursor-pointer items-center gap-3.5 rounded-xl p-1.5 pl-4 shadow-[0_8px_24px_rgba(15,23,42,0.14)] transition-colors duration-300 active:scale-[0.98] lg:inline-flex ${
              isLightBg
                ? "bg-[#141619] text-white hover:bg-black"
                : "bg-white text-slate-950 hover:bg-white/95"
            }`}
          >
            <span className="text-[13px] font-semibold tracking-[0.06em] uppercase">
              LET&apos;S TALK
            </span>
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-lg transition-all duration-300 group-hover:translate-x-0.5 ${
                isLightBg
                  ? "bg-white text-slate-950"
                  : "bg-[#141619] text-white"
              }`}
            >
              <HugeiconsIcon
                icon={ArrowRight02Icon}
                size={17}
                strokeWidth={2}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Expanded White Menu Card (Center pill on desktop, full-width top card on mobile) */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 bg-slate-950/20 backdrop-blur-[2px]"
              aria-hidden="true"
            />
            <motion.div
              key="nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={{ opacity: 0, y: -14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "top center" }}
              className="fixed inset-x-4 top-4 z-50 rounded-2xl bg-white p-5 text-[#1A1A1A] shadow-[0_24px_60px_rgba(15,23,42,0.22)] sm:inset-x-6 sm:top-5 lg:inset-x-auto lg:top-5 lg:left-1/2 lg:w-[420px] lg:-translate-x-1/2 lg:p-6"
            >
              {/* Card Header */}
              <div className="flex items-center justify-end gap-3 lg:justify-between">
                <span className="text-[12px] font-semibold tracking-[0.04em] text-[#263BBF] uppercase sm:text-[13px]">
                  MENU
                </span>
                <span
                  aria-hidden="true"
                  className="h-3.5 w-px bg-[#263BBF]/25 lg:hidden"
                />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[#263BBF] transition hover:bg-[#263BBF]/10"
                >
                  <HugeiconsIcon icon={Cancel01Icon} size={18} strokeWidth={2} />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="mt-4 flex flex-col gap-0.5 lg:mt-6 lg:gap-1">
                {NAV_LINKS.map((item, idx) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{
                      duration: 0.28,
                      delay: 0.04 + idx * 0.03,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="block text-[28px] leading-[1.12] font-semibold tracking-[-0.035em] text-[#1A1A1A] uppercase transition hover:text-[#263BBF] lg:text-[34px]"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Footer: Live Time + Social Icons */}
              <div className="mt-12 flex items-center justify-between lg:mt-14">
                <span className="text-xs font-semibold tracking-tight text-[#263BBF] uppercase lg:text-sm">
                  {currentTime || " "}
                </span>

                <div className="flex items-center gap-3 lg:gap-1.5">
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="inline-flex items-center justify-center text-[#263BBF] transition hover:opacity-80 lg:h-9 lg:w-9 lg:rounded-md lg:bg-[#EAEBEC] lg:hover:bg-[#DFE1E4]"
                  >
                    <HugeiconsIcon
                      icon={Linkedin01Icon}
                      size={16}
                      strokeWidth={1.9}
                    />
                  </a>
                  <a
                    href="#contact"
                    aria-label="Email"
                    onClick={(e) => {
                      e.preventDefault();
                      setMenuOpen(false);
                      setSubmitted(false);
                      setChatOpen(true);
                    }}
                    className="inline-flex items-center justify-center text-[#263BBF] transition hover:opacity-80 lg:h-9 lg:w-9 lg:rounded-md lg:bg-[#EAEBEC] lg:hover:bg-[#DFE1E4]"
                  >
                    <HugeiconsIcon icon={Mail01Icon} size={16} strokeWidth={1.9} />
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="inline-flex items-center justify-center text-[#263BBF] transition hover:opacity-80 lg:h-9 lg:w-9 lg:rounded-md lg:bg-[#EAEBEC] lg:hover:bg-[#DFE1E4]"
                  >
                    <HugeiconsIcon
                      icon={InstagramIcon}
                      size={16}
                      strokeWidth={1.9}
                    />
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Have a Chat Modal */}
      {chatOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Have a chat"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-5 backdrop-blur-md"
        >
          <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#18191B] p-6 text-white shadow-2xl sm:p-7">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 text-sm font-semibold">
                <HugeiconsIcon icon={Calendar03Icon} size={18} />
                <span>Start something unforgettable</span>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Close chat modal"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/15 text-white/75 transition hover:bg-white/10 hover:text-white"
              >
                <HugeiconsIcon icon={Cancel01Icon} size={16} />
              </button>
            </div>

            {submitted ? (
              <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-5 text-center">
                <p className="text-sm font-semibold text-white">
                  It&apos;s in our inbox.
                </p>
                <p className="mt-1 text-xs text-white/70">
                  Grab a coffee—we&apos;ll reply with fresh ideas within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setChatOpen(false)}
                  className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-slate-950"
                >
                  Done
                </button>
              </div>
            ) : (
              <form
                className="mt-5 flex flex-col gap-3"
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (chatSubmitting) return;
                  setChatSubmitting(true);
                  setChatError("");
                  try {
                    const res = await fetch("/api/contact", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        name: chatName,
                        email: chatEmail,
                        notes: chatMessage,
                        topics: ["Quick Chat"],
                        source: "navbar-modal",
                        website_hp: chatHoneypot,
                      }),
                    });
                    const data = await res.json();
                    if (!res.ok) {
                      throw new Error(data.error || "Could not send message.");
                    }
                    setSubmitted(true);
                    setChatName("");
                    setChatEmail("");
                    setChatMessage("");
                  } catch (err) {
                    setChatError(
                      err instanceof Error
                        ? err.message
                        : "Something went wrong. Please try again."
                    );
                  } finally {
                    setChatSubmitting(false);
                  }
                }}
              >
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={chatHoneypot}
                  onChange={(e) => setChatHoneypot(e.target.value)}
                  aria-hidden="true"
                  className="hidden"
                />
                <input
                  type="text"
                  required
                  value={chatName}
                  onChange={(e) => setChatName(e.target.value)}
                  placeholder="What should we call you?"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-white/50 focus:outline-none"
                />
                <input
                  type="email"
                  required
                  value={chatEmail}
                  onChange={(e) => setChatEmail(e.target.value)}
                  placeholder="Your best email"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-white/50 focus:outline-none"
                />
                <textarea
                  rows={3}
                  required
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  placeholder="Tell us the story you want to build..."
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-white/50 focus:outline-none"
                />
                {chatError && (
                  <p className="rounded-lg border border-red-500/30 bg-red-500/15 px-3 py-2 text-xs text-red-200">
                    {chatError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={chatSubmitting}
                  className="mt-1 inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-semibold tracking-[0.04em] text-slate-950 uppercase transition hover:bg-white/90 disabled:opacity-60"
                >
                  <span>{chatSubmitting ? "Sending..." : "Send it over"}</span>
                  <HugeiconsIcon icon={ArrowRight02Icon} size={15} />
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
