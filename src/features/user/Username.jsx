import { useSelector } from "react-redux"
import { getUserName } from "./userSlice"

export default function Username() {
  const username = useSelector(getUserName)
  if (!username) return null
  return (
    <div className=" text-sl hidden font-semibold md:block">{username}</div>
  )
}
