import { useState } from 'react'
import { Link } from 'react-router'

export function SigninHeader() {
    const [language, setLanguage] = useState("en");

    return (
        <>
            <header className="static top-0 left-0 w-full z-50 px-7 py-5 max-w-7xl mx-auto text-black">
                <nav className="flex justify-between items-center">
                    <Link to={'../'}>
                        <button className="flex text-red-600 font-bold text-3xl cursor-pointer">NETFLIX</button>
                    </Link>
                    <div className="flex justify-center gap-5">
                        <div>
                            <select
                                value={language}
                                onChange={(e) => setLanguage(e.target.value)}
                                className="bg-black text-gray-300 border border-gray-600 rounded px-3 py-2">
                                <option value="en">English</option>
                                <option value="es">Español</option>
                                <option value="fr">Français</option>
                                <option value="de">Deutsch</option>
                            </select>
                        </div>
                    </div>
                </nav>
            </header>
        </>
    )
}