import Recipe from './Recipe'
import SnowfallAnimation from './Snowfall'
import recipes from './tarifler.json'

export default function Home() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-red-100 to-green-100 relative overflow-hidden">
            <SnowfallAnimation numSnowflakes={30} zIndex={10} />
            <div className="container mx-auto px-4 py-8 relative z-10">
                <h1 className="text-5xl font-bold text-center mb-2 text-red-600 drop-shadow-lg">Yeni Yıl Örgü Tarifleri</h1>
                <p className="text-center mb-8">Tamamladığın adımlara tıklamayı dene!</p>
                <div className="flex flex-col gap-8">
                    {recipes.map((recipe, index) => (
                        <Recipe recipe={recipe} key={index} />
                    ))}
                </div>
            </div>
        </div>
    )
}

