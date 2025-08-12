import { useDispatch } from "react-redux"
import { deleteFromCart } from "../features/cart/cartSlice"
import Button from "./Button"

export default function DeleteItem({ pizzaId }) {
  const dispatch = useDispatch()
  return (
    <Button onClick={() => dispatch(deleteFromCart(pizzaId))} type="small">
      Remove
    </Button>
  )
}
