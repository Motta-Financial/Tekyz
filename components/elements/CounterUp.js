"use client"
import { useEffect, useState } from "react"

export default function CounterUp({ count, time = 2000 }) {
  const [currentCount, setCurrentCount] = useState(0)

  useEffect(() => {
    const increment = count / (time / 16)
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= count) {
        setCurrentCount(count)
        clearInterval(timer)
      } else {
        setCurrentCount(Math.floor(current))
      }
    }, 16)

    return () => clearInterval(timer)
  }, [count, time])

  return <span>{currentCount}</span>
}
