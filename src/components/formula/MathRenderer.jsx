import { useMemo } from 'react'
import katex from 'katex'

function renderMath(text) {
  if (!text) return ''

  const parts = []
  let remaining = text

  while (remaining.length > 0) {
    const displayMatch = remaining.match(/^\$\$([\s\S]*?)\$\$/)
    if (displayMatch) {
      parts.push({ type: 'display', content: displayMatch[1], key: parts.length })
      remaining = remaining.slice(displayMatch[0].length)
      continue
    }

    const inlineMatch = remaining.match(/^\$([^$\n]+?)\$/)
    if (inlineMatch) {
      parts.push({ type: 'inline', content: inlineMatch[1], key: parts.length })
      remaining = remaining.slice(inlineMatch[0].length)
      continue
    }

    const nextDollar = remaining.indexOf('$')
    if (nextDollar === -1) {
      parts.push({ type: 'text', content: remaining, key: parts.length })
      break
    }
    if (nextDollar > 0) {
      parts.push({ type: 'text', content: remaining.slice(0, nextDollar), key: parts.length })
      remaining = remaining.slice(nextDollar)
    } else {
      parts.push({ type: 'text', content: remaining[0], key: parts.length })
      remaining = remaining.slice(1)
    }
  }

  return parts
}

function renderKatex(content, displayMode) {
  try {
    return katex.renderToString(content, {
      throwOnError: false,
      displayMode,
    })
  } catch {
    return null
  }
}

function MathPart({ part }) {
  if (part.type === 'text') {
    const html = part.content
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
    return <span dangerouslySetInnerHTML={{ __html: html }} />
  }

  const html = renderKatex(part.content, part.type === 'display')
  if (!html) {
    return <span>{part.content}</span>
  }

  if (part.type === 'display') {
    return <div className="katex-display my-2" dangerouslySetInnerHTML={{ __html: html }} />
  }
  return <span dangerouslySetInnerHTML={{ __html: html }} />
}

export default function MathRenderer({ content, className = '' }) {
  const parts = useMemo(() => renderMath(content), [content])

  if (typeof content !== 'string') return null

  return (
    <span className={`math-content text-blue-700 dark:text-blue-300 ${className}`}>
      {parts.map((part) => (
        <MathPart key={part.key} part={part} />
      ))}
    </span>
  )
}
