import z from "zod"

export default function Page() {

    // Data mentah
    let dataMentah = {
        nama: 'Ebibi',
        umur: 16,
        email: 'ebibi',
        hobi: ['Ngoding', 'Nonton Drakor']
    }

    // Data peraturan
    let rules = z.object({
        nama: z.string().min(5, { message: "Nama minimal 5 karakter"}),
        umur: z.number(),
        email: z.string().email({ message: "email harus valid"}),
        hobi: z.array(z.string())
    }
    )
    // Validasi/Perbandingan 
    try {
        let hasil = rules.safeParse(dataMentah)
        console.log("Data benar", hasil)
    } catch (error) {
        console.log("Data salah", error.errors)
    }
}