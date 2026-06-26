import { motion } from 'framer-motion'

export default function SplitText({ text, as: Tag = 'h2', className = '', delay = 0 }) {
  const words = text.split(' ')

  return (
    <Tag className={className} style={{ overflow: 'hidden' }}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.3em] last:mr-0">
          <motion.span
            className="inline-block"
            initial={{ y: '100%', opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: delay + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
