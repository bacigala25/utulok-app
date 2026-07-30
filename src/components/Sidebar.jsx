import { Link } from "react-router-dom";



function Sidebar() {
  return (
    <div className="w-64 bg-slate-800 text-white p-4 ">
        <h2 className="text-xl font-bold mb-6">
            Utulok
        </h2>
        <nav className="flex flex-col">
            <Link to="/">Dashboard</Link>
            <Link to="/animals">Zvierata</Link>
            <Link to="/animals/new">Pridat zviera</Link>
        </nav>
        

    </div>
  )
}

export default Sidebar