import React from 'react'

const Button = ({ text, onClick, className }) => {
  return (
    <>
    <button
      id="button"
      onClick={onClick}
      className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 
      bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg ${className}`}
    >
      {text}
    </button>
    </>
  )
}

export default Button