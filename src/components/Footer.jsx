import { FiMapPin, FiPhone, FiMail } from 'react-icons/fi'
import { FaLinkedin, FaXTwitter, FaInstagram, FaYoutube } from 'react-icons/fa6'
import logo from '../assets/logo.png'

const socials = [
  { name: 'LinkedIn',  icon: FaLinkedin,  href: '#' },
  { name: 'Twitter',   icon: FaXTwitter,  href: '#' },
  { name: 'Instagram', icon: FaInstagram, href: '#' },
  { name: 'YouTube',   icon: FaYoutube,   href: '#' },
]

const quickLinks = [
  { name: 'Home',              href: '#home' },
  { name: 'Gallery',           href: '#gallery' },
  { name: 'Practice Areas',    href: '#practice' },
  { name: 'Advocates',         href: '#advocates' },
  { name: 'Contact',           href: '#contact' },
  { name: 'Book Consultation', href: '#booking' },
]

const practiceLinks = [
  'Criminal Defence & Bail',
  'Family & Matrimonial Law',
  'Constitutional Remedies',
  'Human Rights Protection',
  'Civil Matters',
  'Legal Opinions & Advice',
]

export default function Footer() {
  return (
    <footer className="bg-[--color-void] border-t border-[#f95d9b]/[0.08] relative">
      {/* Top glow */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-gold]/25 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* Brand */}
          <div className="space-y-5">
            <a href="#home" className="flex items-center gap-3 group w-fit">
              <img
                src={logo}
                alt="ManYog Legal"
                className="h-11 w-11 rounded-xl object-cover ring-2 ring-[--color-gold]/25 group-hover:ring-[--color-gold]/50 transition-all duration-400"
              />
              <div>
                <h3 className="text-[--color-ice] font-display font-black text-[14px] leading-tight">
                  ManYog <span className="text-gold-gradient">Legal</span>
                </h3>
                <p className="text-[--color-muted] text-[9px] uppercase tracking-[0.2em] font-medium mt-0.5">
                  Avenue
                </p>
              </div>
            </a>
            <p className="text-[--color-muted] text-[13px] leading-[1.75]">
              Chamber of Advocacy — Excellence in legal representation, committed to justice and ethical practice.
            </p>
            <div className="flex gap-2.5">
              {socials.map(({ name, icon: Icon, href }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={name}
                  className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-[--color-muted] hover:text-[--color-gold] hover:border-[--color-gold]/30 hover:bg-[--color-gold]/10 transition-all duration-300"
                >
                  <Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[--color-ice] text-[12px] font-semibold uppercase tracking-[0.18em] mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map(({ name, href }) => (
                <li key={name}>
                  <a
                    href={href}
                    className="group flex items-center gap-2 text-[--color-muted] text-[13px] hover:text-[--color-gold] transition-colors duration-300"
                  >
                    <span className="w-1 h-1 rounded-full bg-[--color-gold]/30 group-hover:bg-[--color-gold] transition-colors" />
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Practice Areas */}
          <div>
            <h4 className="text-[--color-ice] text-[12px] font-semibold uppercase tracking-[0.18em] mb-5">Practice Areas</h4>
            <ul className="space-y-2.5">
              {practiceLinks.map((area) => (
                <li key={area}>
                  <a
                    href="#practice"
                    className="group flex items-center gap-2 text-[--color-muted] text-[13px] hover:text-[--color-gold] transition-colors duration-300"
                  >
                    <span className="w-1 h-1 rounded-full bg-[--color-gold]/30 group-hover:bg-[--color-gold] transition-colors" />
                    {area}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div>
            <h4 className="text-[--color-ice] text-[12px] font-semibold uppercase tracking-[0.18em] mb-5">Contact Info</h4>
            <ul className="space-y-3.5 mb-7">
              <li className="flex items-start gap-2.5">
                <FiMapPin className="text-[--color-gold] shrink-0 mt-0.5 text-sm" />
                <span className="text-[--color-muted] text-[12px] leading-[1.7]">
                  Office No. 605, 6th Floor, Signature Global Mall, Plot No. 6, Sector 3, Vaishali, Ghaziabad, UP, India
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <FiPhone className="text-[--color-gold] shrink-0 text-sm" />
                <a href="tel:+919205273065" className="text-[--color-muted] text-[13px] hover:text-[--color-gold] transition-colors">
                  +91 92052 73065
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <FiMail className="text-[--color-gold] shrink-0 text-sm" />
                <a href="mailto:manyog.legal.info@gmail.com" className="text-[--color-muted] text-[13px] hover:text-[--color-gold] transition-colors truncate">
                  manyog.legal.info@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#f95d9b]/[0.06]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[--color-muted] text-[11px]">
            &copy; {new Date().getFullYear()} The ManYog Legal Avenue. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {['Privacy Policy', 'Terms of Service', 'Disclaimer'].map((link) => (
              <a key={link} href="#" className="text-[--color-muted] text-[11px] hover:text-[--color-gold] transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
