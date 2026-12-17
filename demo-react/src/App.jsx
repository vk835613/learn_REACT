import "./app.css";
import DemoAPI from "./components/demoAPI";
import Home from "./pages/Home";
import { Routes, Route } from 'react-router-dom';
function App() {

  return (
    <div className="main">
        <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/demo" element={<DemoAPI/>} />
        </Routes>
    </div>
  )
}

export default App
