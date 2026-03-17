import React from 'react'
import { NavLink } from 'react-router-dom'


const Navbar = () => {
  return (
    <div className="w-full flex justify-center py-5 bg-gray-900 shadow-lg">

      

      <div className="flex gap-10 text-lg font-semibold">
        <NavLink to="/"
          className={({ isActive }) =>
            `px-4 py-2 rounded-lg transition-all ${
              isActive
                ? "bg-blue-600 text-white"
                : "text-gray-300 hover:text-white hover:bg-gray-700"
            }`
          }
        >
          Home
        </NavLink>

        <NavLink to="/pastes"
          className={({ isActive }) =>
            `px-4 py-2 rounded-lg transition-all ${
              isActive
                ? "bg-blue-600 text-white"
                : "text-gray-300 hover:text-white hover:bg-gray-700"
            }`
          }
        >
          Pastes
        </NavLink>
      </div>
    </div>
  )
}

export default Navbar
