import React, { useState, useEffect } from 'react'
import useCurr from './useCurr'
import useCurrInfo from './useCurr'

const App = () => {
  // 1. State Management
  const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState("usd")
  const [to, setTo] = useState("inr")
  const [convertedAmount, setConvertedAmount] = useState(0)

  // 2. Data Fetching via Hook
  const currencyInfo = useCurrInfo(from)
  const options = Object.keys(currencyInfo)

  // 3. Core Functions
  const swap = () => {
    setFrom(to)
    setTo(from)
    setConvertedAmount(amount)
    setAmount(convertedAmount)
  }
const convert = () => {
  // 1. Get the specific rate for the "to" currency
  const rate = currencyInfo[to];

  // 2. Perform the multiplication
  if (rate) {
    setConvertedAmount(amount * rate);
  } else {
    console.error("Rate data not found for:", to);
  }
};
  return (
    <div className='h-screen w-full flex flex-col justify-center items-center bg-black'>
      <div className='relative w-[600px] bg-black border-2 border-amber-500 rounded-lg p-8'>
        
        {/* FROM SECTION */}
        <div className='bg-zinc-900 w-full p-5 mb-2 rounded-md border border-zinc-700'>
          <label className='text-white text-sm block mb-2'>FROM</label>
          <div className='flex gap-4'>
            <input 
              type="number"
              className='bg-amber-50 flex-grow h-12 text-xl px-4 rounded outline-none text-black'
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
            />
            <select 
              className='bg-gray-200 h-12 px-3 rounded cursor-pointer font-bold text-black'
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            >
              {options.map((currency) => (
                <option key={currency} value={currency}>{currency.toUpperCase()}</option>
              ))}
            </select>
          </div>
        </div>

        {/* SWAP BUTTON */}
        <button 
          onClick={swap}
          className='absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 z-10 bg-blue-600 text-white px-4 py-1 rounded-md border-2 border-white hover:bg-blue-700'
        >
          SWAP
        </button>

        {/* TO SECTION */}
        <div className='bg-zinc-900 w-full p-5 rounded-md border border-zinc-700'>
          <label className='text-white text-sm block mb-2'>TO</label>
          <div className='flex gap-4'>
            <input 
              type="number"
              className='bg-amber-50 flex-grow h-12 text-xl px-4 rounded outline-none text-black'
              value={convertedAmount}
              readOnly
            />
            <select 
              className='bg-gray-200 h-12 px-3 rounded cursor-pointer font-bold text-black'
              value={to}
              onChange={(e) => setTo(e.target.value)}
            >
              {options.map((currency) => (
                <option key={currency} value={currency}>{currency.toUpperCase()}</option>
              ))}
            </select>
          </div>
        </div>

        {/* CONVERT BUTTON */}
        <button 
          onClick={convert}
          className='w-full mt-6 bg-blue-600 text-white py-4 rounded-lg text-xl font-bold hover:bg-blue-700'
        >
          Convert {from.toUpperCase()} to {to.toUpperCase()}
        </button>
      </div>
    </div>
  )
}

export default App

