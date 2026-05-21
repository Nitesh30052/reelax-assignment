const Input = ({
  label,
  type,
  placeholder,
  name,
  value,
  onChange,
}) => {
  return (
    <div>
      <label className="block text-sm text-gray-600 mb-2">
        {label}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        name={name}
        value={value}
        onChange={onChange}
        className="w-full border border-gray-300 rounded-md p-3 outline-none focus:border-blue-500"
      />
    </div>
  )
}

export default Input