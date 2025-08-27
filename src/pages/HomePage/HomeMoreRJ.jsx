export function HomeMoreRJ() {
    return (
        <section className="py-10 max-w-7xl mx-auto px-6">
            <h2 className="text-3xl mb-8 ml-6">More Reasons to Join</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-6">
                {/* Card 1 */}
                <div className="bg-gradient-to-b from-[#1a1a2e] to-[#2a0d35] p-6 rounded-2xl shadow-lg flex flex-col justify-between h-80">
                    <div>
                        <h3 className="text-xl font-bold mb-3">Enjoy on your TV</h3>
                        <p className="text-gray-300">
                            Watch on Smart TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray players, and more.
                        </p>
                    </div>
                    <div className="mt-6 flex justify-end">
                        <span className="text-4xl">📺</span>
                    </div>
                </div>

                {/* Card 2 */}
                <div className="bg-gradient-to-b from-[#1a1a2e] to-[#2a0d35] p-6 rounded-2xl shadow-lg flex flex-col justify-between">
                    <div>
                        <h3 className="text-xl font-bold mb-3">Download your shows to watch offline</h3>
                        <p className="text-gray-300">
                            Save your favorites easily and always have something to watch.
                        </p>
                    </div>
                    <div className="mt-6 flex justify-end">
                        <span className="text-4xl">⬇️</span>
                    </div>
                </div>

                {/* Card 3 */}
                <div className="bg-gradient-to-b from-[#1a1a2e] to-[#2a0d35] p-6 rounded-2xl shadow-lg flex flex-col justify-between">
                    <div>
                        <h3 className="text-xl font-bold mb-3">Watch everywhere</h3>
                        <p className="text-gray-300">
                            Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.
                        </p>
                    </div>
                    <div className="mt-6 flex justify-end">
                        <span className="text-4xl">🔭</span>
                    </div>
                </div>

                {/* Card 4 */}
                <div className="bg-gradient-to-b from-[#1a1a2e] to-[#2a0d35] p-6 rounded-2xl shadow-lg flex flex-col justify-between">
                    <div>
                        <h3 className="text-xl font-bold mb-3">Create profiles for kids</h3>
                        <p className="text-gray-300">
                            Send kids on adventures with their favorite characters in a space made just for them.
                        </p>
                    </div>
                    <div className="mt-6 flex justify-end">
                        <span className="text-4xl">👶</span>
                    </div>
                </div>
            </div>
        </section>
    )
}