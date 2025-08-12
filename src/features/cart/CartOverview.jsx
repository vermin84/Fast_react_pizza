import { useSelector } from "react-redux"
import { Link } from "react-router-dom"

import { formatCurrency } from "../../utils/helpers"
import { getTotalCartPrice, getTotalCartQuantity } from "./cartSlice"

function CartOverview() {
  const totalCartQuantity = useSelector(getTotalCartQuantity)
  const totalCartPrice = useSelector(getTotalCartPrice)

  if (!totalCartQuantity) return null
  return (
    <div className="flex items-center justify-between bg-stone-700 px-5 py-4 text-stone-200 md:px-10">
      <p className="  space-x-5 md:space-x-8 ">
        <span>{totalCartQuantity} pizzas</span>
        <span>{formatCurrency(totalCartPrice)}</span>
      </p>

      <Link to={"/cart"} className="text-stone-300">
        Open cart &rarr;
      </Link>
    </div>
  )
}

export default CartOverview
