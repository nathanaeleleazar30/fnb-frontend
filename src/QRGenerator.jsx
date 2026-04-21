import { useState, useEffect } from 'react'
import QRCode from 'qrcode'

const API_BASE = 'http://127.0.0.1:8000/api'
const FRONTEND_URL = 'http://localhost:5173'

export default function QRGenerator() {
    const [tables, setTables] = useState([])
    const [loading, setLoading] = useState(true)
    const [qrImages, setQrImages] = useState({}) // { table_id: dataURL }

    useEffect(() => {
        fetch(`${API_BASE}/tables`)
            .then(r => r.json())
            .then(async data => {
                if (data.success) {
                    setTables(data.data)
                    // Generate QR untuk semua meja sekaligus
                    const images = {}
                    for (const table of data.data) {
                        const url = `${FRONTEND_URL}/?token=${table.qr_token}`
                        images[table.id] = await QRCode.toDataURL(url, {
                            width: 300,
                            margin: 2,
                            color: {
                                dark: '#1f2937',
                                light: '#ffffff',
                            },
                        })
                    }
                    setQrImages(images)
                }
                setLoading(false)
            })
            .catch(err => { console.error(err); setLoading(false) })
    }, [])

    const handleDownload = (table) => {
        const link = document.createElement('a')
        link.href = qrImages[table.id]
        link.download = `qr-meja-${table.table_number}.png`
        link.click()
    }

    const handlePrintAll = () => {
        window.print()
    }

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center bg-gray-50">
                <div className="text-center">
                    <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-orange-200 border-t-orange-500"></div>
                    <p className="font-semibold text-gray-500">Membuat QR Code...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 font-sans">

            {/* HEADER - disembunyikan saat print */}
            <header className="sticky top-0 z-40 bg-white shadow-md print:hidden">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
                    <div>
                        <h1 className="text-xl font-extrabold text-gray-800">📱 QR Code Generator</h1>
                        <p className="text-xs text-gray-400">{tables.length} meja tersedia</p>
                    </div>
                    <button
                        onClick={handlePrintAll}
                        className="rounded-xl bg-orange-500 px-4 py-2 text-sm font-bold text-white transition hover:bg-orange-600 active:scale-95"
                    >
                        🖨️ Print Semua
                    </button>
                </div>
            </header>

            {/* GRID QR */}
            <main className="mx-auto max-w-6xl px-4 py-8">
                <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4 print:grid-cols-3 print:gap-4">
                    {tables.map(table => (
                        <div
                            key={table.id}
                            className="flex flex-col items-center rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100 print:rounded-none print:shadow-none print:ring-0 print:border print:border-gray-300"
                        >
                            {/* QR IMAGE */}
                            {qrImages[table.id] ? (
                                <img
                                    src={qrImages[table.id]}
                                    alt={`QR Meja ${table.table_number}`}
                                    className="h-40 w-40 rounded-xl object-contain print:h-36 print:w-36"
                                />
                            ) : (
                                <div className="flex h-40 w-40 items-center justify-center rounded-xl bg-gray-100">
                                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-orange-200 border-t-orange-500"></div>
                                </div>
                            )}

                            {/* INFO MEJA */}
                            <div className="mt-4 text-center">
                                <p className="text-2xl font-black text-gray-800">Meja {table.table_number}</p>
                                <p className="mt-1 text-xs text-gray-400">Scan untuk memesan</p>
                                <p className="mt-1 break-all text-xs text-gray-300 print:hidden">
                                    token: {table.qr_token}
                                </p>
                            </div>

                            {/* TOMBOL DOWNLOAD - disembunyikan saat print */}
                            <button
                                onClick={() => handleDownload(table)}
                                className="mt-4 w-full rounded-xl bg-orange-50 py-2 text-sm font-bold text-orange-600 transition hover:bg-orange-500 hover:text-white active:scale-95 print:hidden"
                            >
                                ⬇️ Download
                            </button>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    )
}