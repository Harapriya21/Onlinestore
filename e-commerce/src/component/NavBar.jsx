
import React from "react";

const NavBar = ({ search, setSearch }) => {
  return (
    <div className="bg-blue-600 text-white p-4 flex justify-between">
      <h1 className="text-xl font-bold">Online Store</h1>

      <input
        type="text"
        placeholder="Search products..."
        className="p-2 rounded text-black"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
};

export default NavBar;
