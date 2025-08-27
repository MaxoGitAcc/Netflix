import './HomeRegister.css'

export function HomeRegister() {
    return (
        <>
            <section className="flex flex-col justify-center items-center h-screen text-center max-w-6xl mx-auto px-6">
                <h1 className="text-7xl font-bold">
                    Unlimited movies, TV <br /> shows, and more
                </h1>
                <p className="font-bold mt-8 text-2xl">
                    Starts at EUR 9.39$ Cancel anytime.
                </p>

                <div className="mt-10">
                    <h3 className="font-medium">
                        Ready to watch? Enter your email to create or restart your membership
                    </h3>
                    <div className="mt-4 flex gap-2">
                        <input
                            type="email"
                            placeholder="Email address"
                            className="w-full border border-red-700 px-[25px] py-3 rounded-sm text-left placeholder:text-left"
                        />
                        <button className="bg-red-600 px-10 whitespace-nowrap rounded-sm cursor-pointer">
                            Get Started
                        </button>
                    </div>
                </div>
            </section>
        </>
    )
}