import { Link } from "react-router-dom"

export default function LinkButton({ children, to }) {
  const className =
    "text-blue-600 transition-colors duration-300 hover:text-blue-800"
  return (
    <Link className={className} to={to}>
      {children}
    </Link>
  )
}
