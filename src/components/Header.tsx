import { Link } from "react-router-dom"


function Header() {
  return (
    <header className="bg-blue-600 text-white flex items-center justify-between px-6 py-3 shadow-md">
      <h1 className="text-xl font-semibold">MyApp</h1>
      <nav className="flex gap-4">
        <Link to={"/"} className="hover:text-gray-200 transition">Home</Link>
      </nav>
    </header>
  )
}

export default Header
