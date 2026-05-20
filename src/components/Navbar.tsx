import { Link, useLocation } from "react-router-dom"

function Navbar() {

    const location = useLocation();
    const linkClass = (path: string) =>
        `px-3 py-2 rounded-md text-sm font-medium ${location.pathname === path
            ? "bg-yellow-400 test-gray-900"
            : "text-gray-700 hover:bg-yellow-100"
        }`
    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
                {/* App title */}
                <h1 className="text-2xl font-bold test-gray-800">
                    My Notes App
                </h1>
                {/* navigation bar */}
                <div className="flex gap-2 flex-wrap mt-2 sm:mt-0">
                    <Link to="/" className={linkClass("/")}>Home</Link>
                    <Link to="/archive" className={linkClass("/archive")}>Archive</Link>
                    <Link to="/trash" className={linkClass("/trash")}>Trash</Link>
                </div>
            </div>
        </nav>
    )
}

export default Navbar