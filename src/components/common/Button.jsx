const Button = ({ children, className, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-3 rounded-md transition-all duration-200 ${className}`}
    >
      {children}
    </button>
  )
}

export default Button