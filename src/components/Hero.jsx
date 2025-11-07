function Hero() {
  return (
    <div className="relative h-[90vh] w-full">
      <img
        className="w-full h-full object-cover"
        src="https://image.tmdb.org/t/p/original/ugS5FVfCI3RV0ZwZtBV3HAV75OX.jpg"
        alt="Hero Banner"
      />
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/90 via-transparent to-black/40"></div>
      <div className="absolute bottom-24 left-12 space-y-4 max-w-xl">
        <h1 className="text-5xl font-bold">Money Heist</h1>
        <p className="text-gray-300">
          Eight thieves take hostages and lock themselves in the Royal Mint of Spain
          as a criminal mastermind manipulates the police to carry out his plan.
        </p>
        <div className="space-x-3">
          <button className="bg-white text-black px-6 py-2 rounded font-semibold">
            ▶ Play
          </button>
          <button className="bg-gray-500/70 text-white px-6 py-2 rounded font-semibold">
            More Info
          </button>
        </div>
      </div>
    </div>
  );
}


export default Hero;