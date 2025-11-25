import { ThemeToggle } from './components/ThemeToggle';
import { Card } from './components/Card';

import car1Front from './assets/car-1-front.jpg';
import car1Back from './assets/car-1-back.jpg';
import car2Front from './assets/car-2-front.jpg';
import car2Back from './assets/car-2-back.jpg';
import car3Front from './assets/car-3-front.jpg';
import car3Back from './assets/car-3-back.jpg';

const cards = [
  { id: 1, front: car1Front, back: car1Back },
  { id: 2, front: car2Front, back: car2Back },
  { id: 3, front: car3Front, back: car3Back },
];

function App() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center font-sans p-8">
      <header className="w-full max-w-[1200px] flex justify-between items-center mb-12 p-6 bg-(--bg-secondary) rounded-xl shadow-(--shadow-sm) transition-colors duration-300">
        <h1 className="text-2xl md:text-3xl font-semibold">Interactive Flipping Card</h1>
        <ThemeToggle />
      </header>

      <main className="w-full max-w-[1200px] flex flex-wrap justify-center gap-8">
        {cards.map((card) => (
          <div key={card.id} className="flex justify-center items-center">
            <Card
              id={card.id}
              frontImage={card.front}
              backImage={card.back}
            />
          </div>
        ))}
      </main>
    </div>
  );
}

export default App;
