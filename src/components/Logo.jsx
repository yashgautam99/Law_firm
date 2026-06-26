import { FaScaleBalanced } from 'react-icons/fa6'

export default function Logo({ size = 'md' }) {
  const sizes = {
    sm: 'h-10',
    md: 'h-12',
    lg: 'h-14',
  }

  const iconSizes = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl',
  }

  const textSizes = {
    sm: 'text-[15px]',
    md: 'text-[17px]',
    lg: 'text-xl',
  }

  return (
    <div className={`flex items-center gap-3 group ${sizes[size]}`}>
      <div className="relative flex items-center justify-center w-[44px] h-[44px] rounded-2xl bg-gradient-to-br from-[--color-accent] to-[--color-accent-dark] shadow-lg shadow-[--color-accent]/20 group-hover:shadow-xl group-hover:shadow-[--color-accent]/30 transition-all duration-300">
        <FaScaleBalanced className={`${iconSizes[size]} text-[--color-bg]`} />
        <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[--color-accent-light] border-2 border-[--color-bg]" />
      </div>
      <div className="leading-tight">
        <p className={`${textSizes[size]} font-display font-bold text-[--color-text] tracking-tight`}>
          Man<span className="text-gradient">Yog</span>
        </p>
        <p className="text-[9px] uppercase tracking-[0.2em] font-alt text-[--color-accent] font-semibold leading-none -mt-0.5">
          Legal Avenue
        </p>
      </div>
    </div>
  )
}
