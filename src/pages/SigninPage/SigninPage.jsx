import { SigninHeader } from './SigninHeader'
import { Link } from 'react-router'

export function SigninPage() {
    return (
        <>
            <SigninHeader />
            <section className='max-w-7xl mx-auto  flex justify-center items-center'>
                <div className='bg-black/60 max-w-6xl mx-auto size-4/12 m-5 mt-9 pt-9 pb-5 rounded-xl '>
                    <h1 className='text-3xl font-bold mb-5 ml-10'>Sign in</h1>
                    <div className='flex justify-center items-center'>
                        <input 
                            type="email" 
                            placeholder='Email or phone number' 
                            className='flex border-2 border-gray-200 hover:border-red-500 size-9/12 py-3 rounded-sm pl-3'
                        />
                    </div>
                    <div className='flex justify-center items-center mt-5'>
                        <input 
                            type="password"
                            placeholder='Password'  
                            className='flex border-2 border-gray-200 hover:border-red-500 size-9/12 py-3 rounde-sm pl-3'  
                        />
                    </div>
                    <div className='flex justify-center items-center mx-auto mt-6 bg-red-700 size-9/12 rounded-sm'>
                        <button className='text-xl py-3'>Sign In</button>
                    </div>
                    <div className='flex justify-center items-center mt-5'>
                        <p className='text-gray-400'>OR</p>
                    </div>
                    <div className='flex justify-center items-center mx-auto mt-6 bg-gray-600/50 size-9/12 rounded-sm'>
                        <button className='text-xl py-3'>Use a Sign-in Code</button>
                    </div>
                    <div className='flex justify-center items-center mt-3'>
                       <Link to={'https://www.netflix.com/ge/loginHelp'}>
                            <p className='underline'>Forgot password?</p>
                       </Link>
                    </div>
                    <div className='flex mt-5 ml-5'>
                        <input type="checkbox"/>
                        <p className='text-xl'>Remember me</p>
                    </div>
                </div>
            </section>
        </>
    )
}