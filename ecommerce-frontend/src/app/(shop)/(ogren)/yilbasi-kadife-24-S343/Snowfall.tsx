'use client'

import React from 'react'

interface SnowfallAnimationProps {
  numSnowflakes?: number
  minSize?: number
  maxSize?: number
  minDuration?: number
  maxDuration?: number
  zIndex?: number
}

const SnowfallAnimation: React.FC<SnowfallAnimationProps> = ({
  numSnowflakes = 50,
  minSize = 10,
  maxSize = 20,
  minDuration = 5,
  maxDuration = 15,
  zIndex = 50,
}) => {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" style={{ zIndex }}>
      <Snowflakes
        numSnowflakes={numSnowflakes}
        minSize={minSize}
        maxSize={maxSize}
        minDuration={minDuration}
        maxDuration={maxDuration}
      />
    </div>
  )
}

const Snowflakes: React.FC<SnowfallAnimationProps> = ({
  numSnowflakes,
  minSize,
  maxSize,
  minDuration,
  maxDuration,
}) => {
  return (
    <>
      {[...Array(numSnowflakes)].map((_, index) => (
        <Snowflake
          key={index}
          index={index}
          minSize={minSize}
          maxSize={maxSize}
          minDuration={minDuration}
          maxDuration={maxDuration}
        />
      ))}
    </>
  )
}

interface SnowflakeProps extends SnowfallAnimationProps {
  index: number
}

const Snowflake: React.FC<SnowflakeProps> = ({
  index,
  minSize,
  maxSize,
  minDuration,
  maxDuration,
}) => {
  const size = Math.random() * (maxSize! - minSize!) + minSize!
  const left = Math.random() * 100
  const animationDuration = Math.random() * (maxDuration! - minDuration!) + minDuration!
  const delay = Math.random() * -10

  return (
    <div
      className="absolute"
      style={{
        left: `${left}vw`,
        animation: `snowfall ${animationDuration}s linear infinite`,
        animationDelay: `${delay}s`,
        top: '-5vh',
        '--left-ini': `${Math.random() * 20 - 10}vw`,
        '--left-end': `${Math.random() * 20 - 10}vw`,
      } as React.CSSProperties}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 2L14.5 9.5H21L16 14L18 21L12 17L6 21L8 14L3 9.5H9.5L12 2Z"
          fill="white"
          fillOpacity="0.8"
        />
      </svg>
    </div>
  )
}

export default SnowfallAnimation
