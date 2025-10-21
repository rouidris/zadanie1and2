import Header from "./components/Header"
import News from "./components/News"
import { Routes, Route, Link } from "react-router-dom";

export default function App() {
  return (
    <div>
      <nav className=" mx-auto p-4 bg-gray-800 flex gap-4">
        <Link to="/" className="text-3xl md:text-xl font-bold px-[50px] text-gray-100 ">Праздник(задание1)</Link>
        <Link to="/about" className="text-3xl md:text-xl font-bold px-10 text-gray-100">Новости школы(задание2)</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Header />} />
        <Route path="/about" element={<News />} />
      </Routes>
    </div>
  );
}