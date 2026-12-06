"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion, type MotionProps } from "motion/react"

import { cn } from "@/lib/utils"

interface WordRotateProps {
  words: string[]
  duration?: number
  motionProps?: MotionProps
  className?: string
}

export function WordRotate({
  words,
  duration = 2500,
  motionProps = {
    initial: { opacity: 0, y: -50 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 50 },
    transition: { duration: 0.25, ease: "easeOut" },
  },
  className,
}: WordRotateProps) {
  const [index, setIndex] = useState(0)
  const [hasRotated, setHasRotated] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setHasRotated(true)
      setIndex((prevIndex) => (prevIndex + 1) % words.length)
    }, duration)

    // Clean up interval on unmount
    return () => clearInterval(interval)
  }, [words, duration])

  return (
    <div className="overflow-hidden py-2">
      <AnimatePresence mode="wait" initial={false}>
        <motion.h1
          key={words[index]}
          className={cn(className)}
          {...motionProps}
          initial={hasRotated ? motionProps.initial : false}
        >
          {words[index]}
        </motion.h1>
      </AnimatePresence>
    </div>
  )
}
