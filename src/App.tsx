import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Archive from "./pages/Archive"
import Trash from "./pages/Trash"
import Navbar from "./components/Navbar"


function App() {

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/trash" element={<Trash />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
