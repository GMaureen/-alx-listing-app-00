import React from "react";

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md p-4 flex justify-between items-center">
      <div className="text-2xl font-bold">ALX Listing</div>
      <nav className="space-x-4">
        <button className="px-4 py-2 bg-blue-500 text-white rounded">Sign In</button>
        <button className="px-4 py-2 bg-green-500 text-white rounded">Sign Up</button>
      </nav>
    </header>
  );
};

export default Header;