import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromPastes } from "../redux/pasteSclice";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { FaEdit, FaEye, FaTrash, FaCopy, FaShare } from "react-icons/fa";

const Paste = () => {

  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const filteredData = pastes.filter((paste) =>
    paste.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleDelete(pasteId) {
    dispatch(removeFromPastes(pasteId));
    toast.success("Paste Deleted");
  }

  return (
    <div className="flex flex-col items-center min-h-screen bg-gradient-to-br from-black via-gray-900 to-blue-950 text-white pt-6">

      {/* Search */}
      <input
        className="p-3 rounded-xl w-[700px] bg-black border border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        type="search"
        placeholder="Search paste here..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Paste List */}
      <div className="flex flex-col gap-6 mt-8 w-[900px]">

        {filteredData.length > 0 &&
          filteredData.map((paste) => {
            return (

              <div
                className="flex justify-between items-center border border-gray-700 bg-gray-900 rounded-xl p-5 shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300"
                key={paste._id}
              >

                {/* LEFT SIDE */}
                <div className="flex flex-col gap-2 max-w-[70%]">

                  <div className="text-xl text-blue-400 font-semibold">
                    {paste.title}
                  </div>

                  <div className="text-gray-300">
                    {paste.content}
                  </div>

                </div>


                {/* RIGHT SIDE */}
                <div className="flex flex-col items-end gap-3">

                  {/* Buttons */}
                  <div className="flex gap-4 text-lg">

                    <button
                      className="text-yellow-400 hover:text-yellow-500"
                      onClick={() => {
                        navigate(`/?pasteId=${paste._id}`);
                      }}
                    >
                      <FaEdit />
                    </button>

                    <button
                      className="text-blue-400 hover:text-blue-500"
                      onClick={() => {
                        navigate(`/pastes/${paste._id}`);
                      }}
                    >
                      <FaEye />
                    </button>

                    <button
                      className="text-red-400 hover:text-red-500"
                      onClick={() => handleDelete(paste._id)}
                    >
                      <FaTrash />
                    </button>

                    <button
                      className="text-green-400 hover:text-green-500"
                      onClick={() => {
                        navigator.clipboard.writeText(paste.content);
                        toast.success("Copied to clipboard");
                      }}
                    >
                      <FaCopy />
                    </button>

                    <button
                      className="text-purple-400 hover:text-purple-500"
                      onClick={() => {
                        const share = `${window.location.origin}/pastes/${paste._id}`;
                        navigator.clipboard.writeText(share);
                        toast.success("Share link copied");
                      }}
                    >
                      <FaShare />
                    </button>

                  </div>

                  {/* Date */}
                  <div className="text-sm text-gray-400">
                    {new Date(paste.createdAt).toLocaleDateString()}
                  </div>

                </div>

              </div>

            );
          })}

      </div>

    </div>
  );
};

export default Paste;