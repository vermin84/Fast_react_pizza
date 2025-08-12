import { useDispatch } from "react-redux"
import { decraseQuantity, incraseQuantity } from "../features/cart/cartSlice"
import Button from "./Button"

export default function ChangeQuantity({ pizzaId, quantity }) {
  const dispatch = useDispatch()
  return (
    <div className="flex items-center gap-2 md:gap-4">
      <Button type="round" onClick={() => dispatch(decraseQuantity(pizzaId))}>
        -
      </Button>
      <span>{quantity}</span>
      <Button type="round" onClick={() => dispatch(incraseQuantity(pizzaId))}>
        +
      </Button>
    </div>
  )
}
