import { FiArrowUpRight } from 'react-icons/fi'
import { FaLinkedin, FaXTwitter, FaInstagram } from 'react-icons/fa6'
import Logo from './Logo'


export default function Footer() {
  return (
    <footer className="bg-[--color-bg] border-t border-[--color-border] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-14">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8">
          <Logo size="lg" />

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6">
            {['Home', 'Chamber', 'Practice', 'Philosophy', 'Gallery', 'Connect'].map(link => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-[11px] sm:text-[12px] text-[--color-text-dim] hover:text-[--color-accent] transition-colors font-alt">{link}</a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {[{ icon: FaLinkedin, href: '#' }, { icon: FaXTwitter, href: '#' }, { icon: FaInstagram, href: '#' }].map(({ icon: Icon, href }) => (
              <a key={href} href={href} className="w-9 sm:w-8 h-9 sm:h-8 rounded-xl glass-card flex items-center justify-center text-[--color-text-dim] hover:text-[--color-accent]"><Icon className="text-sm" /></a>
            ))}
            <a href="#connect" className="btn-primary text-[11px] !py-2.5 sm:!py-2 !px-5 sm:!px-4 !rounded-full whitespace-nowrap">Book Consult <FiArrowUpRight className="text-[10px]" /></a>
          </div>
        </div>
      </div>

      <div className="border-t border-[--color-border-light]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-[9px] sm:text-[10px] text-[--color-text-dim] text-center sm:text-left">&copy; {new Date().getFullYear()} The ManYog Legal Avenue. All rights reserved.</p>
          <div className="flex items-center gap-4">
            {['Privacy', 'Terms', 'Disclaimer'].map(link => (
              <a key={link} href="#" className="text-[9px] sm:text-[10px] text-[--color-text-dim] hover:text-[--color-accent] transition-colors">{link}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
