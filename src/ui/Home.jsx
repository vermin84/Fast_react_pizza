import { useSelector } from "react-redux"
import CreateUser from "../features/user/CreateUser"
import Button from "./Button"
function Home() {
  const username = useSelector((state) => state.user.username)
  return (
    <div className=" h-full bg-stone-200  px-4 py-4 text-center">
      <h1 className=" mb-8 text-2xl font-semibold md:mb-12 md:text-3xl">
        The best pizza.
        <br />
        <span className="text-yellow-600">
          Straight out of the oven, straight to you.
        </span>
      </h1>
      {username === "" ? (
        <CreateUser />
      ) : (
        <Button to={"/menu"} type={"primary"}>
          Continue ordering, {username}
        </Button>
      )}
    </div>
  )
}

export default Home
