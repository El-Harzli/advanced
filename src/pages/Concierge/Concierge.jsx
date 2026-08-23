import { motion } from "framer-motion";
import {
  IoHomeOutline,
  IoPeopleOutline,
  IoDocumentTextOutline,
  IoMegaphoneOutline,
  IoBarChartOutline,
  IoHeadsetOutline,
} from "react-icons/io5";
import PropertyConcierge from "../Home/Sections/PropertyConcierge";
import Footer from "../Home/Sections/Footer";
import usePageTitle from "../../hooks/usePageTitle";

const SERVICES = [
  {
    icon: IoHomeOutline,
    title: "Full Property Management",
    description:
      "Day-to-day upkeep, maintenance coordination, and inspections — your property stays in the same condition you left it.",
  },
  {
    icon: IoPeopleOutline,
    title: "Tenant & Buyer Screening",
    description:
      "Thorough background and reference checks before anyone steps through the door, so you only meet serious, qualified parties.",
  },
  {
    icon: IoDocumentTextOutline,
    title: "Legal & Administrative Support",
    description:
      "Contracts, permits, and paperwork handled by people who know Moroccan property law — one less thing on your plate.",
  },
  {
    icon: IoMegaphoneOutline,
    title: "Marketing & Staging",
    description:
      "Professional photography, staging guidance, and placement across our network to get your property seen by the right people.",
  },
  {
    icon: IoBarChartOutline,
    title: "Owner Reporting",
    description:
      "Regular, clear updates on your property's performance — no chasing us for answers.",
  },
  {
    icon: IoHeadsetOutline,
    title: "24/7 Support",
    description:
      "A dedicated point of contact for anything that comes up, whenever it comes up.",
  },
];

const STEPS = [
  {
    number: "01",
    title: "Consultation",
    description: "We learn your property, your goals, and what 'taken care of' means to you.",
  },
  {
    number: "02",
    title: "Proposal",
    description: "A clear plan and scope of service, tailored to your property — no generic packages.",
  },
  {
    number: "03",
    title: "Onboarding",
    description: "We handle the transition, from photography to paperwork, with minimal input needed from you.",
  },
  {
    number: "04",
    title: "Ongoing Care",
    description: "Your dedicated concierge manages it from here, with regular updates so you're never in the dark.",
  },
];

function Concierge() {
  usePageTitle("Property Concierge");
  return (
    <>
      <section className="bg-primary-500 pt-24 sm:pt-28 md:pt-32 lg:pt-36 pb-10 md:pb-14 text-center">
        <div className="wrapper max-w-2xl mx-auto">
          <p className="uppercase text-[11px] font-medium text-accent-500 tracking-[0.22em] mb-3">
            White Glove Service
          </p>
          <h1 className="text-[32px] sm:text-[40px] md:text-[46px] font-semibold tracking-tight leading-[1.15] text-main mb-4">
            Property Concierge
          </h1>
          <p className="text-[14px] sm:text-[15px] text-secondary leading-relaxed max-w-lg mx-auto">
            For homeowners and investors who want their property fully cared
            for — without being the one doing the caring. We manage it like
            it&rsquo;s our own.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white py-14 md:py-20">
        <div className="wrapper">
          <div className="text-center mb-10 md:mb-14">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="h-px w-10 bg-linear-to-r from-transparent to-accent-500"></div>
              <p className="uppercase text-[10px] font-medium text-accent-500 tracking-[0.22em]">
                What&rsquo;s Included
              </p>
              <div className="h-px w-10 bg-linear-to-l from-transparent to-accent-500"></div>
            </div>
            <h2 className="text-[26px] md:text-[34px] font-semibold tracking-tight text-main">
              Everything, Handled
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {SERVICES.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white rounded-[24px] border border-gold-400/30 p-6 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(109,33,60,0.08)] hover:border-gold-400/50 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-[16px] bg-linear-to-br from-accent-500/10 to-accent-500/5 border border-accent-500/20 flex items-center justify-center mb-4">
                  <service.icon className="w-5 h-5 text-accent-500" strokeWidth={1.5} />
                </div>
                <h3 className="text-[16px] font-semibold text-main mb-1.5">
                  {service.title}
                </h3>
                <p className="text-[13px] text-secondary leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-primary-600 py-14 md:py-20">
        <div className="wrapper">
          <div className="text-center mb-10 md:mb-14">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="h-px w-10 bg-linear-to-r from-transparent to-accent-500"></div>
              <p className="uppercase text-[10px] font-medium text-accent-500 tracking-[0.22em]">
                The Process
              </p>
              <div className="h-px w-10 bg-linear-to-l from-transparent to-accent-500"></div>
            </div>
            <h2 className="text-[26px] md:text-[34px] font-semibold tracking-tight text-main">
              How It Works
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {STEPS.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="relative"
              >
                <span className="text-[48px] font-bold leading-none bg-linear-to-br from-accent-500/15 via-accent-500/10 to-transparent bg-clip-text text-transparent">
                  {step.number}
                </span>
                <h3 className="text-[16px] font-semibold text-main mt-2 mb-1.5">
                  {step.title}
                </h3>
                <p className="text-[13px] text-secondary leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Same dark CTA section used as a teaser on the homepage — reused
          here as the actual closer, since it's already built exactly for
          this: direct WhatsApp/call channels plus the confidentiality
          framing that matches a concierge offering. */}
      <PropertyConcierge />
      <Footer />
    </>
  );
}

export default Concierge;
