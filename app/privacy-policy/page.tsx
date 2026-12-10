import Link from "next/link";
import Navbar from "../components/Navbar";
import BlurText from "../components/BlurText";
import Footer from "../components/Footer";

const POLICY_SECTIONS = [
  {
    num: "01",
    heading: "Information We Collect",
    body: "When you reach out through our contact form, book a discovery call, or subscribe to updates, we collect only the details you voluntarily share—such as your name, email address, phone number, company name, and project notes.",
  },
  {
    num: "02",
    heading: "How We Use Your Information",
    body: "We use your contact details strictly to respond to project inquiries, prepare proposals, deliver contracted creative and engineering work, and share occasional studio updates if you've opted in. We never sell, rent, or trade your personal data.",
  },
  {
    num: "03",
    heading: "Analytics & Cookies",
    body: "We may use privacy-respecting, lightweight analytics to understand general site traffic and improve page performance. You can disable cookies anytime through your browser settings without affecting core site navigation.",
  },
  {
    num: "04",
    heading: "Third-Party Services",
    body: "Our site may link to external platforms such as WhatsApp, LinkedIn, Instagram, or project case studies. Once you leave designncode.studio, those platforms operate under their own privacy policies.",
  },
  {
    num: "05",
    heading: "Data Retention & Your Rights",
    body: "You may request access to, correction of, or deletion of any personal information we hold about you at any time by emailing hello@designncode.studio. We retain project correspondence only for as long as needed to support our work together.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main id="top" className="min-h-screen w-full bg-white text-slate-950">
      <Navbar isLightBg />

      <section className="mx-auto mt-[15px] mb-[15px] w-full max-w-[1040px] px-4 pt-28 pb-10 sm:px-6 sm:pt-32 sm:pb-12 lg:px-10">
        <span className="inline-flex items-center rounded-md bg-[#F3F1EC] px-2.5 py-1 text-[11px] font-medium tracking-[0.08em] text-slate-700 uppercase">
          Last updated · December 2026
        </span>

        <h1 className="mt-4 text-[clamp(2.25rem,5vw,4rem)] leading-[0.98] font-semibold tracking-[-0.04em] text-slate-950 uppercase">
          <BlurText
            as="span"
            text="Privacy Policy"
            effect="blur"
            animateBy="words"
            direction="top"
            staggerFrom="start"
            trigger="load"
            delay={70}
            stepDuration={0.35}
            blur={8}
            distance={30}
          />
        </h1>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          At DesignnCode Studio, we respect your time, your inbox, and your
          privacy. Here is a clear, plain-English overview of how we handle
          information across our website.
        </p>

        <div className="mt-12 divide-y divide-dashed divide-slate-200 border-t border-b border-dashed border-slate-200">
          {POLICY_SECTIONS.map((section) => (
            <div
              key={section.num}
              className="grid grid-cols-1 gap-4 py-7 sm:grid-cols-12 sm:gap-8 sm:py-8"
            >
              <div className="sm:col-span-4">
                <span className="text-xs font-medium tracking-wider text-slate-400">
                  {section.num}
                </span>
                <h2 className="mt-1 text-lg font-semibold tracking-tight text-slate-950">
                  {section.heading}
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-slate-600 sm:col-span-8 sm:text-[15px]">
                {section.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            Questions about this policy? Reach us anytime via our{" "}
            <Link
              href="/contact"
              className="font-medium text-slate-950 underline underline-offset-4 hover:text-[#263BBF]"
            >
              contact page
            </Link>
            .
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
