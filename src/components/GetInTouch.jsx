import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiPhone,
  FiMail,
  FiClock,
  FiArrowRight,
  FiCheckCircle,
  FiChevronDown,
  FiMapPin,
  FiCalendar,
} from "react-icons/fi";
import emailjs from "@emailjs/browser";

const practices = [
  "Criminal Defence & Bail",
  "Family & Matrimonial Law",
  "Constitutional Remedies",
  "Human Rights Protection",
  "Civil Matters",
  "Legal Opinions & Advice",
];
const timeSlots = [
  "10:00 AM – 11:00 AM",
  "11:00 AM – 12:00 PM",
  "12:00 PM – 1:00 PM",
  "2:00 PM – 3:00 PM",
  "3:00 PM – 4:00 PM",
  "4:00 PM – 5:00 PM",
  "5:00 PM – 6:00 PM",
];

export default function GetInTouch() {
  const [step, setStep] = useState("form");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    practice: "",
    date: "",
    time: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Required";
    if (!form.phone.trim() || !/^\+?[\d\s\-]{8,15}$/.test(form.phone))
      errs.phone = "Valid phone required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      errs.email = "Valid email required";
    if (!form.practice) errs.practice = "Select a practice area";
    if (!form.date) errs.date = "Select a date";
    if (!form.time) errs.time = "Select a time";
    setErrors(errs);
    return !Object.keys(errs).length;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSending(true);
    emailjs.init("4lFNGLUtfOQiT5NNn");
    emailjs
      .send("service_kgtkoe7", "template_132vzrr", {
        full_name: form.name,
        phone: form.phone,
        email: form.email,
        practice_area: form.practice,
        preferred_date: form.date,
        preferred_time: form.time,
        message: form.message,
      })
      .then(() => {
        setSending(false);
        setStep("success");
      })
      .catch((err) => {
        setSending(false);
        alert(
          `Failed: ${err.text || "Email error. Please email manyog.legal.info@gmail.com"}`,
        );
      });
  };

  return (
    <section id="connect" className="relative bg-[--color-bg] section-amber">
      <div className="absolute inset-0 bg-vibrant pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[--color-bg] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28 relative">
        <div className="grid lg:grid-cols-[1fr_1px_1fr] gap-10 sm:gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span
              className="section-number"
              style={{ color: "var(--color-amber)" }}
            >
              05 / CONNECT
            </span>
            <div className="accent-line-amber mt-2" />
            <h2
              className="text-[24px] sm:text-[28px] lg:text-[36px] font-display font-black leading-[1.06] mt-4 mb-2"
              style={{ color: "var(--color-text)" }}
            >
              Book a<span className="text-gradient-amber"> Consultation</span>
            </h2>
            <p className="text-[13px] text-[--color-text-muted] mb-6 sm:mb-8">
              Free initial consultation. We'll confirm within 24 hours.
            </p>

            {step === "form" ? (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, name: e.target.value }))
                      }
                      placeholder="Full Name"
                      className="input-theme"
                    />
                    {errors.name && (
                      <p className="text-[#e74c3c] text-[10px] mt-1">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <input
                      type="text"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, phone: e.target.value }))
                      }
                      placeholder="Phone"
                      className="input-theme"
                    />
                    {errors.phone && (
                      <p className="text-[#e74c3c] text-[10px] mt-1">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, email: e.target.value }))
                      }
                      placeholder="Email"
                      className="input-theme"
                    />
                    {errors.email && (
                      <p className="text-[#e74c3c] text-[10px] mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <div className="relative">
                      <select
                        value={form.practice}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, practice: e.target.value }))
                        }
                        className="input-theme appearance-none cursor-pointer"
                      >
                        <option value="">Practice Area</option>
                        {practices.map((p) => (
                          <option key={p} value={p} className="bg-[--color-bg]">
                            {p}
                          </option>
                        ))}
                      </select>
                      <FiChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[--color-text-dim] text-sm pointer-events-none" />
                    </div>
                    {errors.practice && (
                      <p className="text-[#e74c3c] text-[10px] mt-1">
                        {errors.practice}
                      </p>
                    )}
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                    <div className="relative">
                      <input
                        id="date-input"
                        type="date"
                        value={form.date}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, date: e.target.value }))
                        }
                        className="input-theme cursor-pointer sm:cursor-auto"
                        style={{ colorScheme: "dark" }}
                        onFocus={(e) => e.target.showPicker?.()}
                      />
                      {!form.date && (
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[14px] text-[#6b6760] pointer-events-none sm:hidden">
                          Select Date
                        </span>
                      )}
                      <FiCalendar className="absolute right-3 top-1/2 -translate-y-1/2 text-[--color-text-dim] text-base pointer-events-none sm:hidden" />
                    </div>
                    {errors.date && (
                      <p className="text-[#e74c3c] text-[10px] mt-1">
                        {errors.date}
                      </p>
                    )}
                  </div>
                  <div>
                    <div className="relative">
                      <select
                        value={form.time}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, time: e.target.value }))
                        }
                        className="input-theme appearance-none cursor-pointer"
                      >
                        <option value="">Time Slot</option>
                        {timeSlots.map((t) => (
                          <option key={t} value={t} className="bg-[--color-bg]">
                            {t}
                          </option>
                        ))}
                      </select>
                      <FiChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[--color-text-dim] text-sm pointer-events-none" />
                    </div>
                    {errors.time && (
                      <p className="text-[#e74c3c] text-[10px] mt-1">
                        {errors.time}
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, message: e.target.value }))
                    }
                    placeholder="Brief case description..."
                    className="input-theme resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="btn-primary w-full group disabled:opacity-60"
                >
                  {sending ? "Booking..." : "Book Consultation"}{" "}
                  {!sending && (
                    <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                  )}
                </button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card p-8 text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-[--color-accent-muted] border border-[--color-border] flex items-center justify-center mx-auto mb-5">
                  <FiCheckCircle className="text-[26px] text-[--color-accent]" />
                </div>
                <h3 className="text-[22px] font-display font-black text-[--color-text] mb-2">
                  Booked!
                </h3>
                <p className="text-[13px] text-[--color-text-muted]">
                  Thank you,{" "}
                  <strong className="text-[--color-text]">{form.name}</strong>.
                  We'll confirm at{" "}
                  <strong className="text-[--color-accent]">
                    {form.email}
                  </strong>{" "}
                  within 24h.
                </p>
              </motion.div>
            )}
          </motion.div>

          <div className="hidden lg:block w-px bg-gradient-to-b from-transparent via-[--color-amber]/15 to-transparent" />

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span
              className="section-number"
              style={{ color: "var(--color-amber)" }}
            >
              CONTACT
            </span>
            <div className="accent-line-amber mt-2" />
            <h2
              className="text-[24px] sm:text-[28px] lg:text-[36px] font-display font-black leading-[1.06] mt-4 mb-6 sm:mb-8"
              style={{ color: "var(--color-text)" }}
            >
              Reach Out<span className="text-gradient-amber"> Directly</span>
            </h2>

            <div className="space-y-3 mb-8">
              {[
                {
                  label: "Address",
                  value:
                    "Office No. 605, 6th Floor, Signature Global Mall, Sector 3, Vaishali, Ghaziabad, UP",
                  icon: FiMapPin,
                },
                {
                  label: "Phone",
                  value: "+91 92052 73065",
                  href: "tel:+919205273065",
                  icon: FiPhone,
                },
                {
                  label: "Email",
                  value: "manyog.legal.info@gmail.com",
                  href: "mailto:manyog.legal.info@gmail.com",
                  icon: FiMail,
                },
                {
                  label: "Hours",
                  value: "Mon — Sat: 10:00 AM – 7:00 PM",
                  icon: FiClock,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3 p-4 glass-card"
                >
                  <div
                    className="w-9 h-9 rounded-xl border flex items-center justify-center shrink-0"
                    style={{
                      background: "rgba(251,191,36,0.08)",
                      borderColor: "rgba(251,191,36,0.12)",
                      color: "var(--color-amber)",
                    }}
                  >
                    <item.icon className="text-sm" />
                  </div>
                  <div>
                    <p
                      className="text-[10px] uppercase tracking-[0.15em] font-semibold mb-0.5 font-alt"
                      style={{ color: "var(--color-amber)" }}
                    >
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-[13px] text-[--color-text-muted] hover:text-[--color-amber] transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-[13px] text-[--color-text-muted]">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="glass-card overflow-hidden min-h-[220px] relative">
              <iframe
                src="https://maps.google.com/maps?q=Signature+Global+Mall+Vaishali+Ghaziabad&output=embed&z=16"
                className="w-full h-[220px]"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                title="Location"
              />
              <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-[--color-bg]/80 to-transparent pointer-events-none">
                <div className="flex items-center gap-2">
                  <FiMapPin
                    className="text-sm shrink-0"
                    style={{ color: "var(--color-amber)" }}
                  />
                  <span className="text-[11px] text-[--color-text-secondary]">
                    Signature Global Mall, Vaishali
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
