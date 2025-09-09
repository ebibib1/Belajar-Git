"use client"

import { useState } from "react"

// Butuh 2 data
// 1. butuh data mentah/value (email, pass, user, dll)
// 2. data pertaturan validasi
// (nantinya ada di dalam variable)

// Perbandingan : peraturan VS data mentah = hasil

export default function Page() {
    const [output, setOutput] = useState("")
    const [finalOutput, setFinalOutput] = useState("") 

    function tampilData(event) {
        setOutput(event.target.value)
    }

    function showFinalOutput() {
        setFinalOutput(output) 
    }

    return (
        <div className="relative gap-4">
            <h1 className="font-bold justify-center flex text-4xl p-4">Page Registration</h1>
            <div className="relative flex gap-[4rem] justify-center">
                <div className="border-2 w-[500px] h-[65px] rounded-3xl mt-[2rem] flex items-center transform transition-all">
                    <input onChange={tampilData} type="text" className="p-4 block w-full text-base font-mono text-white bg-transparent placeholder-gray-400 focus:outline-none" placeholder="Input nama"/>
                </div>
            </div>

            <div className="relative flex justify-center mt-[2rem]">
                <button onClick={showFinalOutput} className="px-6 font-bold py-3 text-white rounded-xl shadow border-2 transition">
                        show the result
                </button>
            </div>

            <div className="relative flex gap-[4rem] justify-center">
                {finalOutput && (
                    <p className="flex justify-center border-2 p-4 w-[500px] rounded-2xl mt-[2rem] bg-gray-100 text-black">
                        {finalOutput}
                    </p>
                )}
            </div>
        </div>
    )
}
