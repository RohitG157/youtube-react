import React, { useRef, useState } from "react";

const Demo = () => {
  const [y, setY] = useState(0);
  let x = 0;
  const ref = useRef(0);

  return (
    <div className="w-96 h-96 border border-black m-4 p-4">
      <div className="flex">
        <h1 className="text-3xl">x={x}</h1>
        <button
          type="button"
          className="ml-4 px-4 py-2 bg-black text-white font-semibold"
          onClick={() => {
            x = x + 1;
            console.log("x=" + x);
          }}
        >
          Increase x
        </button>
      </div>

      <div className="flex mt-4">
        <h1 className="text-3xl">state={y}</h1>
        <button
          type="button"
          className="ml-4 px-4 py-2 bg-black text-white font-semibold"
          onClick={() => {
            setY(y + 1);
          }}
        >
          Increase y
        </button>
      </div>

      <div className="flex mt-4">
        <h1 className="text-3xl">ref={ref.current}</h1>
        <button
          type="button"
          className="ml-4 px-4 py-2 bg-black text-white font-semibold"
          onClick={() => {
            ref.current = ref.current + 1;
            console.log(ref.current);
          }}
        >
          Increase ref
        </button>
      </div>
    </div>
  );
};

export default Demo;
