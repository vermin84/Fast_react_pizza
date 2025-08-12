import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function SearchOrder() {
  const [query, setQuery] = useState("")
  const navigate = useNavigate()
  function handleSubmit(e) {
    e.preventDefault()
    if (!query) return
    navigate(`order/${query}`)
    setQuery("")
  }
  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="search order #"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className=" w-24 rounded-full border border-yellow-600 bg-yellow-100 px-4 py-2  text-sm placeholder:text-stone-500  focus:outline-none focus:ring focus:ring-yellow-400 focus:ring-offset-1 sm:w-48 md:w-48"
      />
    </form>
  )
}
