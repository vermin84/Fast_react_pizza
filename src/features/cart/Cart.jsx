import { useDispatch, useSelector } from "react-redux"

import Button from "../../ui/Button"
import LinkButton from "../../ui/LinkButton"
import CartItem from "./CartItem"
import EmptyCart from "./EmptyCart"
import { clearCart, getCart } from "./cartSlice"

/*const fakeCart = [
  {
    pizzaId: 12,
    name: "Mediterranean",
    quantity: 2,
    unitPrice: 16,
    totalPrice: 32,
  },
  {
    pizzaId: 6,
    name: "Vegetale",
    quantity: 1,
    unitPrice: 13,
    totalPrice: 13,
  },
  {
    pizzaId: 11,
    name: "Spinach and Mushroom",
    quantity: 1,
    unitPrice: 15,
    totalPrice: 15,
  },
]*/

function Cart() {
  const username = useSelector((state) => state.user.username)
  const cart = useSelector(getCart)
  const dispatch = useDispatch()
  if (!cart.length) return <EmptyCart />
  return (
    <div className="py-2">
      <LinkButton to="/menu"> &larr; Back to menu</LinkButton>

      <h2 className="px-4 py-4 text-xl font-semibold">Your cart, {username}</h2>
      <ul className="divide-y border-b px-4 ">
        {cart.map((item) => (
          <CartItem item={item} key={item.name} />
        ))}
      </ul>
      <div className=" mt-4 grid  gap-2 px-2 sm:block sm:space-x-3 ">
        <Button type="primary" to="/order/new">
          Order pizzas
        </Button>
        <Button type="secondary" onClick={() => dispatch(clearCart())}>
          Clear cart
        </Button>
      </div>
    </div>
  )
}

export default Cart
