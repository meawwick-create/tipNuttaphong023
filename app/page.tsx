"use client";
import { useState } from "react";

const Home = () => {
  const [bill, setBill] = useState<number>(0);
  const [selectedTip, setSelectedTip] = useState<number | null>(null);
  const [tipAmount, setTipAmount] = useState<number>(0);
  const [tt,setTotal] =  useState<number>(0);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    setBill(value);
  };
    const calculate = () => {
    if (selectedTip !== null) {
      const tip = bill * (selectedTip / 100);
      setTipAmount(tip);
      setTotal(bill + tip);
    }
  };

  return (
    <div className="w-[900px] h-screen p-5 bg-amber-200 mx-auto shadow-2xl">
      <p>
        <h1 className="bg-white w-[374px] mx-auto text-5xl">My Tip Calculator</h1>
        <br></br>
            <br></br>
        <label>Bill Amount </label>
        <input
          type="number"
          className="bg-white border"
          value={bill}
          onChange={handleChange}
        />
      </p>

      <button
        className={`border p-3 rounded-xl m-5 text-xl 
        ${selectedTip === 5 ? "bg-green-500 text-white" : "bg-blue-300"}`}
        onClick={() => {
          const newValue = selectedTip === 5 ? null : 5;
          setSelectedTip(newValue);

        }}
      >
        5%
      </button>
      <button
        className={`border p-3 rounded-xl m-5 text-xl 
        ${selectedTip === 10 ? "bg-green-500 text-white" : "bg-blue-300"}`}
        onClick={() => {
          const newValue = selectedTip === 10 ? null : 10;
          setSelectedTip(newValue);

        }}
      >
        10%
      </button>
      <p className="text-xl mt-4">Tip Amount
        <label className="block  bg-white w-[200px]">{tipAmount}</label>
      </p>
      <p className="text-xl">Total
        <label className="block  bg-white w-[200px]">{tt}</label>
      </p>
       
     < p>
<button  className = "bg-green-200 border p-3 rounded-xl m-5 text-xl "
onClick={calculate}>คำนวณ</button>
</p>
    </div>
    
  );
};
export default Home;