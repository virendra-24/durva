import { motion } from 'framer-motion'

const TYPE_STYLES = {
  tip: 'border-l-4 border-secondary bg-cyan-50 dark:bg-cyan-950/30',
  warning: 'border-l-4 border-warning bg-amber-50 dark:bg-amber-950/30',
  danger: 'border-l-4 border-danger bg-red-50 dark:bg-red-950/30',
  success: 'border-l-4 border-success bg-green-50 dark:bg-green-950/30',
  info: 'border-l-4 border-primary bg-blue-50 dark:bg-blue-950/30',
  default: 'glass-card',
}

export default function SummaryCard({ items, title, icon: Icon, type = 'default', variant = 'list' }) {
  if (!items?.length) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`rounded-2xl p-5 md:p-6 ${TYPE_STYLES[type] || TYPE_STYLES.default}`}
    >
      {title && (
        <div className="flex items-center gap-2 mb-4">
          {Icon && <Icon className="w-5 h-5 text-primary" />}
          <h3 className="font-semibold text-lg">{title}</h3>
        </div>
      )}
      {variant === 'paragraph' ? (
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{items}</p>
      ) : (
        <ul className="space-y-3">
          {items.map((item, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex gap-3 text-slate-700 dark:text-slate-300"
            >
              <span className="shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center font-bold mt-0.5">
                {i + 1}
              </span>
              <span className="leading-relaxed">{typeof item === 'string' ? item : item.text}</span>
            </motion.li>
          ))}
        </ul>
      )}
    </motion.div>
  )
}
