import React, { useState, useEffect } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToPastes, updateToPastes } from "../redux/pasteSclice";

const ViewPaste = () => {

  const {id} = useParams();

  const allPastes = useSelector((state) => state.paste.pastes);

  const paste = allPastes.filter((p) => p._id === id)[0];
  console.log("Final Paste", paste);


  return (
     <div className="flex flex-col items-center min-h-screen bg-gradient-to-r from-gray-900 to-gray-800 text-white p-10">

      <div className="w-[750px] bg-gray-900 border border-gray-700 rounded-xl p-6 shadow-lg">

        {/* Title */}
       <div className="flex flex-col gap-3">

          <label className="text-blue-400 text-sm">Title</label>

          <input
            className="p-3 rounded-lg bg-black border border-gray-700 focus:outline-none"
            type="text"
            value={paste?.title}
            disabled
          />

        </div>

        <div className="mt-6 flex flex-col gap-3">
            <label className="text-blue-400 text-sm">Content</label>

            <textarea
              className="p-4 rounded-2xl min-w-[500px] bg-black"
              value={paste.content}
              placeholder="Enter Content..."
              disabled
              onChange={(e) => setValue(e.target.value)}
              rows={20}
            />
        </div>

      </div>

      
    </div>
  )
}

export default ViewPaste
