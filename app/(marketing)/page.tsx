export default function LandingPage() {
    return (
        <main className="flex flex-col items-center justify-center min-h-screen">
            <h1 className="font-inter text-7xl text-center w-[80%] font-extrabold">
                Descubre{' '}
                <span className="bg-purple-700">
                    por qué
                </span>{' '}
                abandonan tus videos.
            </h1>
            <div className="w-[50%] mt-10 flex flex-row items-center gap-5 bg-black border px-5 py-4 border-white rounded-[50px]">
                <input/>
                <button className="ml-auto bg-purple-700 px-4 py-3 rounded-[50px] font-inter font-bold">Analizar</button>
            </div>
        </main>
    )
}