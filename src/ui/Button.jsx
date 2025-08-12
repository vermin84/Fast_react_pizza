import { Link } from "react-router-dom"

export default function Button({ children, disabled, to, type, onClick }) {
  const base =
    "inline-block items-center content-center  rounded-full bg-yellow-500 text-center   text-stone-800 transition-colors duration-300 hover:bg-yellow-300 focus:bg-yellow-300 focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:ring-offset-2 disabled:cursor-not-allowed"
  const styles = {
    primary: base + " w-max  px-6 py-4 text-xl font-semibold",
    small: base + " px-4 py-2 text-sm font-bold",
    round: base + " px-2.5 py-1 text-md font-bold",
    secondary:
      "inline-block rounded-full bg-stone-200  px-6 py-4 text-xl font-semibold   text-stone-500 transition-colors duration-300 hover:bg-stone-300 hover:text-stone-800 focus:text-stone-800 focus:bg-stone-300 focus:outline-none focus:ring-2 focus:ring-stone-300 focus:ring-offset-2 disabled:cursor-not-allowed",
  }
  if (to)
    return (
      <Link className={styles[type]} to={to}>
        {children}
      </Link>
    )
  if (onClick)
    return (
      <button disabled={disabled} onClick={onClick} className={styles[type]}>
        {children}
      </button>
    )
  return (
    <button disabled={disabled} className={styles[type]}>
      {children}
    </button>
  )
}
