import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Form, redirect, useActionData, useNavigation } from "react-router-dom"
import { createOrder } from "../../services/apiRestaurant"
import Button from "../../ui/Button"
import store from "../../store"
import { clearCart, getCart, getTotalCartPrice } from "../cart/cartSlice"
import { formatCurrency } from "../../utils/helpers"
import { fetchAddress } from "../user/userSlice"
// https://uibakery.io/regex-library/phone-number
const isValidPhone = (str) =>
  /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
    str,
  )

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

function CreateOrder() {
  const {
    username,
    status: addressStatus,
    position,
    address,
    error: errorAddress,
  } = useSelector((state) => state.user)
  const isLoading = addressStatus === "loading"
  const navigation = useNavigation()
  const dispatch = useDispatch()
  const isSubmitting = navigation.state === "submitting"
  const [withPriority, setWithPriority] = useState(false)
  const cart = useSelector(getCart)

  const cartPrice = useSelector(getTotalCartPrice)

  const totalPrice = withPriority ? cartPrice * 1.2 : cartPrice
  const formErrors = useActionData()
  return (
    <div className=" px-2 py-3">
      <h2 className="pb-5 text-xl font-semibold">Ready to order? Let's go!</h2>

      <Form method="POST" className="grid gap-7">
        <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-6 ">
          <label className=" w-48 font-medium">First Name</label>
          <input
            className="input"
            defaultValue={username}
            type="text"
            name="customer"
            required
          />
        </div>

        <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-6 ">
          <label className=" w-48 font-medium">Phone number</label>
          <div className="w-full">
            <input className="input w-full" type="tel" name="phone" required />
            {formErrors?.phone && (
              <p className="mt-1 rounded-md bg-red-200 p-2 text-xs text-red-600">
                {formErrors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-6 ">
          <label className=" w-48 font-medium">Address</label>
          <div className="relative w-full">
            <input
              disabled={isLoading}
              className="input w-full"
              type="text"
              name="address"
              defaultValue={address}
              required
            />
            {errorAddress && (
              <p className="mt-1 rounded-md bg-red-200 p-2 text-xs text-red-600">
                {errorAddress}
              </p>
            )}
            {!position.longitude && !position.latitude && (
              <span className="absolute right-[3px] top-[3px]">
                <Button
                  disabled={isLoading}
                  type="small"
                  onClick={(e) => {
                    e.preventDefault()
                    dispatch(fetchAddress())
                  }}
                >
                  get adress
                </Button>
              </span>
            )}
          </div>
        </div>

        <div className="mb-4 flex items-center gap-3 ">
          <input
            className="h-6 w-6 accent-yellow-400 transition-all duration-300 focus:outline-none focus:ring focus:ring-yellow-400 focus:ring-offset-2"
            type="checkbox"
            name="priority"
            id="priority"
            value={withPriority}
            onChange={(e) => setWithPriority(e.target.checked)}
          />
          <label htmlFor="priority">Want to yo give your order priority?</label>
        </div>
        <input type="hidden" name="cart" value={JSON.stringify(cart)} />
        <input
          type="hidden"
          name="position"
          value={
            position.longitude && position.latitude
              ? `${position.latitude},${position.longitude}`
              : ""
          }
        />
        <div>
          <Button type="primary" disabled={isSubmitting || isLoading}>
            {isSubmitting
              ? `Creating Order... `
              : `Order now from ${formatCurrency(totalPrice)}`}
          </Button>
        </div>
      </Form>
    </div>
  )
}

export async function action({ request }) {
  const formData = await request.formData()

  const data = Object.fromEntries(formData)

  const order = {
    ...data,
    cart: JSON.parse(data.cart),
    priority: data.priority === "true",
  }

  const errors = {}
  if (!isValidPhone(data.phone))
    errors.phone =
      "Please give us your correct phone number. We might need it to contact you."
  if (Object.keys(errors).length > 0) return errors
  const newOrder = await createOrder(order)

  // Do NOT overuse
  store.dispatch(clearCart())

  return redirect(`/order/${newOrder.id}`)
}

export default CreateOrder
