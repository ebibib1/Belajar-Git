'use client'

import Link from "next/link"
import { use, useState } from "react"


export default function Profile () {
    let [huruf, setHuruf ] = useState ('Y')

    const changeHuruf = () => {
        setHuruf('Z')
    }
    
    const resetHuruf = () => {
        setHuruf('Y')
    }

    return(
        <div className="flex-col justify-center bg-fuchsia-400 h-screen">
            <main>
                <h1 className="flex flex-col pt-[100px] font-extrabold justify-center items-center text-white text-4xl">
                    Halaman Calculate
                    <div className="flex flex-col mt-[100px] font-extrabold text-gray-500 gap-5">
                        <ol className="flex flex-col gap-4 ">
                            <li className="bg-white p-4 text-2xl rounded-xl shadow-2xl">{huruf}</li>  
                        </ol>
                        
                    </div>
                    <div className="flex pt-[50px] gap-4 items-center flex-col sm:flex-row">
                        <button onClick={changeHuruf} className="bg-fuchsia-950 rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#ff89d8] hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-auto md:w-[158px]">
                            Print Z
                        </button>
                        <button onClick={resetHuruf} className="bg-fuchsia-950 rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#ff89d8] hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-auto md:w-[158px]">
                            Reset
                        </button>
                    </div>
                </h1>
            </main>
        </div>
    )
}