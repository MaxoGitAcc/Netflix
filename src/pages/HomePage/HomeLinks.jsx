import { Link } from 'react-router'
import { useState } from 'react'

export function HomeLinks() {
    const [language, setLanguage] = useState("en");
    return (
        <>
            <section className='py-20 max-w-7xl mx-auto px-6'>
                <div className='flex items-center justify-center mb-5'>
                    <h3 className='text-md'>Ready to watch? Enter your email to create or restart your membership</h3>
                </div>
                <div className='flex justify-center items-center mt-5'>
                    <input type="email" placeholder='Email address' className='border-2 border-black mr-2 py-5 size-6/12 rounded-md px-3 text-xl' />
                    <button className='bg-amber-800 py-4 rounded-md lg:size-2/12 md:size-1/12 lg:text-3xl  md:text-2xl font-bold sm:text-xl '>Get started</button>
                </div>
            </section>

            <section className='py-20 max-w-7xl mx-auto px-6'>
                <div>
                    <Link className='underline' to={'https://www.instagram.com/maxo_cocxalashvili/'}>Questions? contact us.</Link>
                </div>
                <div className='grid grid-cols-4 gap-4 text-gray-400 mt-7 underline'>
                    <Link>FAQ</Link>
                    <Link>investor Relations</Link>
                    <Link>Privecy</Link>
                    <Link>Speed Test</Link>

                    <Link>Help center</Link>
                    <Link>Jobs</Link>
                    <Link>Cookie Preferences</Link>
                    <Link>Legal Notices</Link>

                    <Link>Account</Link>
                    <Link>Ways to Watch</Link>
                    <Link>Corporate Information</Link>
                    <Link>Only on Netflix</Link>

                    <Link>Media Center</Link>
                    <Link>Terms of use</Link>
                    <Link>Contact Us</Link>
                </div>

                <div className='mt-7'>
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

                <div className='mt-7 text-gray-600 space-y-4'>
                    <h3>Netflix Georgia</h3>
                    <p>This page is protected by Google reCAPTCHA to ensure you're not a bot. Learn more.</p>
                </div>
            </section>
        </>
    )
}