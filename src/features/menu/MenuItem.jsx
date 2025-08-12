import { useDispatch, useSelector } from "react-redux"
import Button from "../../ui/Button"
import ChangeQuantity from "../../ui/ChangeQuantity"
import DeleteItem from "../../ui/DeleteItem"
import { formatCurrency } from "../../utils/helpers"
import { addToCart, getQuantityById } from "../cart/cartSlice"

function MenuItem({ pizza }) {
  const { id, name, unitPrice, ingredients, soldOut, imageUrl } = pizza

  const quantity = useSelector(getQuantityById(id))

  const dispatch = useDispatch()

  function handleAddToCart() {
    const newItem = {
      pizzaId: id,
      name,
      quantity: 1,
      unitPrice,
      totalPrice: unitPrice * 1,
    }
    dispatch(addToCart(newItem))
  }
  return (
    <li className="flex   gap-3  py-2">
      <img
        src={imageUrl}
        alt={name}
        className={`${soldOut ? "opacity-70 grayscale" : ""} h-24 self-center`}
      />
      <div className="flex grow flex-col gap-1 ">
        <p className="  font-semibold">{name}</p>
        <p className="capitalize italic "> {ingredients.join(", ")}</p>
        <div className="mt-auto flex items-center justify-between">
          {!soldOut ? (
            <p className="text-sm">{formatCurrency(unitPrice)}</p>
          ) : (
            <p className="text-sm opacity-70">Sold out</p>
          )}

          {!soldOut &&
            (!quantity ? (
              <Button type="small" onClick={handleAddToCart}>
                Add to cart
              </Button>
            ) : (
              <div className="flex items-center gap-3 md:gap-8">
                <ChangeQuantity pizzaId={id} quantity={quantity} />
                <DeleteItem pizzaId={id} />
              </div>
            ))}
        </div>
      </div>
    </li>
  )
}

export default MenuItem
