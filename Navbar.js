import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="bg-green-700 text-white p-4 flex justify-between">
      <Link to="/" className="font-bold text-xl">Farm2Fork</Link>
      <div>
        <Link to="/login" className="mr-4">Login</Link>
        <Link to="/register">Register</Link>
      </div>
    </nav>
  );
}

export default Navbar;