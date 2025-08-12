import { Link } from "react-router-dom"
import SearchOrder from "../features/order/SearchOrder"
import Username from "../features/user/Username"

export default function Header() {
  return (
    <header className="flex items-center justify-between border-b border-stone-400 bg-yellow-500 px-4 py-3 uppercase md:px-10">
      <Link to={"/"} className=" text-sm tracking-widest ">
        Fast React Pizza Co{" "}
      </Link>
      <SearchOrder />
      <Username />
    </header>
  )
}
