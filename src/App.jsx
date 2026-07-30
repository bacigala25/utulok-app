import { BrowserRouter, Routes, Route} from "react-router-dom"


import Dashboard from "./pages/Dashboard";
import Animals from "./pages/Animals";
import AddAnimal from "./pages/AddAnimal";
import Sidebar from "./components/Sidebar";


function App() {
  
  return (
    <BrowserRouter>
      <div className="flex min-h-screen">
        <Sidebar />
        
        <Routes>
          <Route path="/" element={<Dashboard />}></Route>
          <Route path="/animals" element={<Animals />}></Route>
          <Route path="/animals/new" element={<AddAnimal />}></Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
}
 

export default App
