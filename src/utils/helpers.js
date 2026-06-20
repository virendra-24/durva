export function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good Morning'
  if (hour < 17) return 'Good Afternoon'
  return 'Good Evening'
}

export function getQuoteOfDay(quotes) {
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000
  )
  return quotes[dayOfYear % quotes.length]
}

export function formatRelativeDate(dateStr) {
  if (!dateStr) return 'Never'
  const date = new Date(dateStr)
  const now = new Date()
  const diffMs = now - date
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Yesterday'
  if (diffDays < 7) return `${diffDays} days ago`
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
}

export function parseMarksWeightage(weightage) {
  const match = String(weightage).match(/(\d+)/)
  return match ? parseInt(match[1], 10) : 0
}

export function getDifficultyLabel(level) {
  const labels = { 1: 'Easy', 2: 'Easy', 3: 'Medium', 4: 'Hard', 5: 'Hard' }
  return labels[level] || 'Medium'
}

export function getDifficultyColor(level) {
  if (level <= 2) return 'text-success bg-green-50 dark:bg-green-950'
  if (level <= 3) return 'text-warning bg-amber-50 dark:bg-amber-950'
  return 'text-danger bg-red-50 dark:bg-red-950'
}

export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}
