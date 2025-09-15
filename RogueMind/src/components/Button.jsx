import React from 'react'

function Button(
    children,
    type = 'button',
    bgColor = '#FF6B35',
    textColor = '#FFFFFF',
    className = '',
    ...props
) {
  return (
    <button className={`px-4 py-2 rounded-2xl ${bgColor} ${textColor} ${className}`} {...props}>{children}</button>
  )
}

export default Button