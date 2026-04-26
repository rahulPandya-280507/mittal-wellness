import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 shadow-md">
      <h1 className="text-xl font-bold text-green-600">
        Mittal Wellness
      </h1>

      <div className="space-x-4">
        <Link to="/">Home</Link>
      </div>
    </nav>
  );
}

export default Navbar;