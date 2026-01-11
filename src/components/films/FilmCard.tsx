import type { Film } from '../../types/swapi';
import { useModal } from '../../context/ModalContext';

interface FilmCardProps {
  film: Film;
}

export function FilmCard({ film }: FilmCardProps) {
  const { openModal } = useModal();

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="bg-sw-dark border border-saber-yellow/20 rounded-lg p-6 hover:border-saber-yellow/60 transition-all card-glow">
      <h2 className="text-xl font-bold text-saber-yellow mb-2 font-starwars tracking-wider">
        Episode {film.episode_id}
      </h2>
      <h3 className="text-lg text-sw-gold mb-3">{film.title}</h3>

      <p className="text-gray-400 text-sm mb-4">
        Released: {formatDate(film.release_date)}
      </p>

      <div className="mb-4">
        {/* Opening Crawl preview, in starwars like way. Ref: https://christopherkade.com/blog/star-wars */}
        <p className="text-gray-300 text-sm line-clamp-4 italic">
          "{film.opening_crawl.replace(/\r\n/g, ' ').slice(0, 200)}..."
        </p>
      </div>

      <div className="space-y-1 text-sm mb-4">
        <p className="text-gray-400">
          <span className="text-saber-yellow">Director:</span> {film.director}
        </p>
        <p className="text-gray-400">
          <span className="text-saber-yellow">Producer:</span> {film.producer}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => openModal('character', film.characters, film.title)}
          className="px-3 py-1.5 bg-saber-yellow/10 text-saber-yellow text-sm rounded
                     hover:bg-saber-yellow/20 transition-all border border-saber-yellow/30"
        >
          Characters ({film.characters.length})
        </button>
        <button
          onClick={() => openModal('starship', film.starships, film.title)}
          className="px-3 py-1.5 bg-saber-blue/10 text-saber-blue text-sm rounded
                     hover:bg-saber-blue/20 transition-all border border-saber-blue/30"
        >
          Starships ({film.starships.length})
        </button>
        <button
          onClick={() => openModal('vehicle', film.vehicles, film.title)}
          className="px-3 py-1.5 bg-saber-green/10 text-saber-green text-sm rounded
                     hover:bg-saber-green/20 transition-all border border-saber-green/30"
        >
          Vehicles ({film.vehicles.length})
        </button>
        <button
          onClick={() => openModal('species', film.species, film.title)}
          className="px-3 py-1.5 bg-saber-purple/10 text-saber-purple text-sm rounded
                     hover:bg-saber-purple/20 transition-all border border-saber-purple/30"
        >
          Species ({film.species.length})
        </button>
      </div>
    </div>
  );
}
