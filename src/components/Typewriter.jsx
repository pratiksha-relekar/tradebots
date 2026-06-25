import { useState, useEffect } from 'react'

const WORDS = ['TRADERS', 'BOTS', 'DEFI', 'ALGO', 'CRYPTO']

export default function Typewriter() {
  const [wordIndex, setWordIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentWord = WORDS[wordIndex]
    const typingSpeed = isDeleting ? 60 : 100
    const pauseAfterType = 2000
    const pauseAfterDelete = 400

    if (!isDeleting && displayText === currentWord) {
      const timeout = setTimeout(() => setIsDeleting(true), pauseAfterType)
      return () => clearTimeout(timeout)
    }

    if (isDeleting && displayText === '') {
      const timeout = setTimeout(() => {
        setIsDeleting(false)
        setWordIndex((prev) => (prev + 1) % WORDS.length)
      }, pauseAfterDelete)
      return () => clearTimeout(timeout)
    }

    const timeout = setTimeout(() => {
      setDisplayText(
        isDeleting
          ? currentWord.slice(0, displayText.length - 1)
          : currentWord.slice(0, displayText.length + 1),
      )
    }, typingSpeed)

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, wordIndex])

  return (
    <span className="typewriter">
      {displayText}
      <span className="typewriter-cursor" aria-hidden="true" />
    </span>
  )
}
