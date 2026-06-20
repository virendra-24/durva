import { motion } from 'framer-motion'
import { useCountdown } from '../../hooks/useCountdown'
import student from '../../data/student.json'

function TimeBlock({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <motion.div
        key={value}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-3xl md:text-5xl font-bold tabular-nums gradient-text"
      >
        {String(value).padStart(2, '0')}
      </motion.div>
      <span className="text-xs md:text-sm text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">
        {label}
      </span>
    </div>
  )
}

export default function ExamCountdown({ compact = false }) {
  const timeLeft = useCountdown(student.examDate)

  if (compact) {
    return (
      <div className="flex items-center gap-2 text-sm">
        <span className="font-bold text-primary">{timeLeft.days}</span>
        <span className="text-slate-500">days to exam</span>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-3xl p-6 md:p-8"
    >
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-slate-600 dark:text-slate-300">
          Exam Countdown
        </h3>
        <p className="text-sm text-slate-500 mt-1">
          {student.board} · {student.exam}
        </p>
      </div>
      <div className="grid grid-cols-4 gap-4 md:gap-8">
        <TimeBlock value={timeLeft.days} label="Days" />
        <TimeBlock value={timeLeft.hours} label="Hours" />
        <TimeBlock value={timeLeft.minutes} label="Minutes" />
        <TimeBlock value={timeLeft.seconds} label="Seconds" />
      </div>
    </motion.div>
  )
}
