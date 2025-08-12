import { useSelector } from "react-redux"
import ChangeQuantity from "../../ui/ChangeQuantity"

import DeleteItem from "../../ui/DeleteItem"
import { formatCurrency } from "../../utils/helpers"
import { getQuantityById } from "./cartSlice"

function CartItem({ item }) {
  const { pizzaId, name, quantity, totalPrice } = item
  const currentQuantity = useSelector(getQuantityById(pizzaId))
  return (
    <li className="py-2 md:flex md:items-center md:justify-between">
      <p className="mb-2 italic">
        {quantity}&times; {name}
      </p>
      <div className="flex items-center justify-between space-x-2">
        <p className="text-sm font-bold"> {formatCurrency(totalPrice)}</p>
        <ChangeQuantity pizzaId={pizzaId} quantity={currentQuantity} />
        <DeleteItem pizzaId={pizzaId} />
      </div>
    </li>
  )
}

export default CartItem
