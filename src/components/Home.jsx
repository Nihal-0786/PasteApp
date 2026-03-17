import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToPastes, updateToPastes } from "../redux/pasteSclice";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchPrams, setSearchParams] = useSearchParams();
  const pasteId = searchPrams.get("pasteId");
  const dispatch = useDispatch();
  const allPaste = useSelector((state) => state.paste.pastes);

   useEffect(() => {
      if(pasteId) {
        const paste = allPaste.find((p) => p._id === pasteId);
        setTitle(paste.title);
        setValue(paste.content);
      }

    }, [pasteId])

  function createPaste() {
    const paste = {
      title: title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    }
    

    if(pasteId) {
      //Update
      dispatch(updateToPastes(paste));
    } else {
      //Create
      dispatch(addToPastes(paste));
    }


    // afte creation or updation 
    setTitle('');
    setValue('');
    setSearchParams({});


  }

  return (
    <>
      
      <div className="flex flex-col items-center min-h-screen bg-gradient-to-r from-gray-900 to-gray-800 text-white p-10">
        <h1 className="text-3xl font-bold mb-8 text-blue-400">
         Paste App
        </h1>

        <div className="flex flex-row gap-6 w-[800px] mb-6">
          <input
            className="flex-1 p-3 rounded-xl bg-gray-900 border border-gray-700 focus:outline-none focus:border-blue-500"
            type="text"
            placeholder="Enter title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <button className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 transition-all" 
            onClick={createPaste}>
            {pasteId ? "Update My paste" : "Create My Paste"}
          </button>
        </div>

        <div className="mt-8">
          <textarea
            className="w-[800px] p-5 rounded-xl bg-gray-900 border border-gray-700 focus:outline-none focus:border-blue-500"
            value={value}
            placeholder="Enter Content..."
            onChange={(e) => setValue(e.target.value)}
            rows={20}
          />
        </div>
      </div>
    </>
  );
};

export default Home;
