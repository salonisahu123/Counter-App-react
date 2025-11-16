
import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div className=" flex items-center justify-center w-screen h-screen bg-gray-600">
      <div className=" backdrop-blur-lg bg-white/10 border border-white/20 rounded-3xl shadow-2xl w-100 text-center">
        
        {/* Counter Display */}
        <div className="h-[7vw]">
          <h1 className="text-7xl font-bold text-white drop-shadow-md ">
            {count}
          </h1>
          <p className="text-gray-200  tracking-widest uppercase text-sm">
            Counter
          </p>
        </div>

        {/* Buttons */}
        <div className="h-[4vw] mb-[15px] flex justify-center gap-6 overflow-hidden">
          <button onClick={() => setCount(count - 1)}
            className="h-[2vw] w-[5vw]  px-6 py-3 rounded-full bg-red-500/70 hover:bg-red-500 text-white font-semibold shadow-lg transition-transform transform hover:scale-110"
          >
            −
          </button>

          <button
            onClick={() => setCount(count + 1)}
            className=" h-[2vw] w-[5vw]  px-6 py-3 rounded-full bg-green-500/70 hover:bg-green-500 text-white font-semibold shadow-lg transition-transform transform hover:scale-110"
          >
            +
          </button>
        </div>

        <div className="h-[3vw] top-[10vw]">
        {/* Reset Button */}
        <button
          onClick={() => setCount(0)}
          className=" w-[18vw] px-6 py-3 rounded-2xl bg-white/20 hover:bg-white/30 text-white font-semibold shadow-md transition-transform transform hover:scale-95 "
        >
          Reset
        </button>
        </div>

      </div>
    </div>
  );
};

export default Counter;
