import Link from "next/link"

export default function Profile () {
    return(
        <div className="flex-col justify-center bg-fuchsia-200 h-screen">
            <main>
                <h1 className="flex flex-col pt-[100px] font-extrabold justify-center items-center text-white text-4xl">
                    Halaman Customer
                    <div className="flex flex-col mt-[100px] font-extrabold text-gray-500 gap-5">
                        <ol className="flex flex-col gap-4 ">
                            <li className="bg-white p-4 text-2xl rounded-xl shadow-2xl">Kim Minjii</li>
                            <li className="bg-white p-4 text-2xl rounded-xl shadow-2xl">Febriyanto Nugrahaa</li>
                        </ol>
                        
                    </div>
                    <div className="flex pt-[50px] gap-4 items-center flex-col sm:flex-row">
                        <Link className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:w-auto" href={"/Customer/Reguler"}>
                            Customer Reguler
                            </Link>
                        <Link className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#7e619e] hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-auto md:w-[158px]" href={"/Dashboard"}>
                            Dashboard
                        </Link>
                    </div>
                </h1>
            </main>
        </div>
    )
}