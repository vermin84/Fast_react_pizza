// Test ID: IIDSAT

import { useEffect } from "react"
import { useFetcher, useLoaderData } from "react-router-dom"
import { getOrder } from "../../services/apiRestaurant"
import {
  calcMinutesLeft,
  formatCurrency,
  formatDate,
} from "../../utils/helpers"
import OrderItem from "./OrderItem"
import UpdateOrder from "./UpdateOrder"

/*const order = {
  id: 'ABCDEF',
  customer: 'Jonas',
  phone: '123456789',
  address: 'Arroios, Lisbon , Portugal',
  priority: true,
  estimatedDelivery: '2027-04-25T10:00:00',
  cart: [
    {
      pizzaId: 7,
      name: 'Napoli',
      quantity: 3,
      unitPrice: 16,
      totalPrice: 48,
    },
    {
      pizzaId: 5,
      name: 'Diavola',
      quantity: 2,
      unitPrice: 16,
      totalPrice: 32,
    },
    {
      pizzaId: 3,
      name: 'Romana',
      quantity: 1,
      unitPrice: 15,
      totalPrice: 15,
    },
  ],
  position: '-9.000,38.000',
  orderPrice: 95,
  priorityPrice: 19,
}*/

function Order() {
  const order = useLoaderData()
  const fetcher = useFetcher()

  useEffect(
    function () {
      if (!fetcher.data && fetcher.state === "idle") fetcher.load("/menu")
    },
    [fetcher],
  )

  // Everyone can search for all orders, so for privacy reasons we're gonna gonna exclude names or address, these are only for the restaurant staff
  const {
    id,
    status,
    priority,
    priorityPrice,
    orderPrice,
    estimatedDelivery,
    cart,
  } = order
  const deliveryIn = calcMinutesLeft(estimatedDelivery)

  return (
    <div className="flex flex-col gap-10 px-2 py-4">
      <div className="flex flex-wrap items-center justify-between gap-5">
        <h2 className=" text-xl font-semibold">Order {id} Status</h2>

        <div className="space-x-3 text-sm font-bold">
          {priority && (
            <span className="rounded-full bg-red-500 px-3 py-2 text-xs text-red-100">
              Priority
            </span>
          )}
          <span className="rounded-full bg-green-500 px-3 py-2 text-xs text-green-100">
            {status} order
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-5 bg-stone-300 px-5 py-4">
        <p className="text-sm font-bold">
          {deliveryIn >= 0
            ? `Only ${calcMinutesLeft(estimatedDelivery)} minutes left 😃`
            : "Order should have arrived"}
        </p>
        <p className="text-xs">
          (Estimated delivery: {formatDate(estimatedDelivery)})
        </p>
      </div>
      <ul className="  divide-y border-b border-t ">
        {cart.map((item) => (
          <OrderItem
            item={item}
            key={item.pizzaId}
            isLoadingIngredients={fetcher.state === "loading"}
            ingredients={
              fetcher.data?.find((el) => el.id === item.pizzaId).ingredients ??
              []
            }
          />
        ))}
      </ul>
      <div className="bg-stone-300 px-5 py-4">
        <p className="mb-3 text-xs font-bold">
          Price pizza: {formatCurrency(orderPrice)}
        </p>
        {priority && (
          <p className="mb-3 text-xs font-bold">
            Price priority: {formatCurrency(priorityPrice)}
          </p>
        )}
        <p className="mt-3 text-sm font-extrabold">
          To pay on delivery: {formatCurrency(orderPrice + priorityPrice)}
        </p>
      </div>
      {!priority && <UpdateOrder order={order} />}
    </div>
  )
}
export async function loader({ params }) {
  const order = getOrder(params.orderId)
  return order
}

export default Order
