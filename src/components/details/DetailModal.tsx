import { useEffect, useState, useMemo } from 'react';
import type { Person, Starship, Vehicle, Species } from '../../types/swapi';
import {
  getMultiplePeople,
  getMultipleStarships,
  getMultipleVehicles,
  getMultipleSpecies,
} from '../../services/api';
import { useModal } from '../../context/ModalContext';
import { useDebounce } from '../../hooks/useDebounce';

type DataItem = Person | Starship | Vehicle | Species;

export function DetailModal() {
  const { modalState, closeModal } = useModal();
  const { isOpen, type, urls, filmTitle } = modalState;

  const [data, setData] = useState<DataItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    if (!isOpen) {
      setSearch('');
      return;
    }
    if (urls.length === 0) return;

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        let result: DataItem[];
        switch (type) {
          case 'character':
            result = await getMultiplePeople(urls);
            break;
          case 'starship':
            result = await getMultipleStarships(urls);
            break;
          case 'vehicle':
            result = await getMultipleVehicles(urls);
            break;
          case 'species':
            result = await getMultipleSpecies(urls);
            break;
        }
        setData(result);
      } catch (err) {
        setError('Failed to fetch data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [isOpen, urls, type]);

  const filteredData = useMemo(() => {
    if (!debouncedSearch.trim()) return data;
    const query = debouncedSearch.toLowerCase();
    return data.filter((item) => {
      const name = 'name' in item ? item.name : '';
      return name.toLowerCase().includes(query);
    });
  }, [data, debouncedSearch]);

  if (!isOpen) return null;

  const config = {
    character: { title: 'Characters', color: 'saber-yellow', placeholder: 'Search characters...' },
    starship: { title: 'Starships', color: 'saber-blue', placeholder: 'Search starships...' },
    vehicle: { title: 'Vehicles', color: 'saber-green', placeholder: 'Search vehicles...' },
    species: { title: 'Species', color: 'saber-purple', placeholder: 'Search species...' },
  }[type];

  const renderItem = (item: DataItem, index: number) => {
    if (type === 'character') {
      const person = item as Person;
      return (
        <div key={index} className="bg-sw-dark rounded-lg p-4 border border-saber-yellow/20">
          <h4 className="text-saber-yellow font-semibold mb-2">{person.name}</h4>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <p className="text-gray-400"><span className="text-gray-500">Height:</span> {person.height} cm</p>
            <p className="text-gray-400"><span className="text-gray-500">Mass:</span> {person.mass} kg</p>
            <p className="text-gray-400"><span className="text-gray-500">Hair:</span> {person.hair_color}</p>
            <p className="text-gray-400"><span className="text-gray-500">Skin:</span> {person.skin_color}</p>
            <p className="text-gray-400"><span className="text-gray-500">Eyes:</span> {person.eye_color}</p>
            <p className="text-gray-400"><span className="text-gray-500">Birth:</span> {person.birth_year}</p>
          </div>
        </div>
      );
    }

    if (type === 'starship') {
      const starship = item as Starship;
      return (
        <div key={index} className="bg-sw-dark rounded-lg p-4 border border-saber-blue/20">
          <h4 className="text-saber-blue font-semibold mb-2">{starship.name}</h4>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <p className="text-gray-400"><span className="text-gray-500">Model:</span> {starship.model}</p>
            <p className="text-gray-400"><span className="text-gray-500">Manufacturer:</span> {starship.manufacturer}</p>
            <p className="text-gray-400"><span className="text-gray-500">Class:</span> {starship.starship_class}</p>
            <p className="text-gray-400"><span className="text-gray-500">Cost:</span> {starship.cost_in_credits} credits</p>
            <p className="text-gray-400"><span className="text-gray-500">Length:</span> {starship.length} m</p>
            <p className="text-gray-400"><span className="text-gray-500">Crew:</span> {starship.crew}</p>
            <p className="text-gray-400"><span className="text-gray-500">Passengers:</span> {starship.passengers}</p>
            <p className="text-gray-400"><span className="text-gray-500">Hyperdrive:</span> {starship.hyperdrive_rating}</p>
          </div>
        </div>
      );
    }

    if (type === 'vehicle') {
      const vehicle = item as Vehicle;
      return (
        <div key={index} className="bg-sw-dark rounded-lg p-4 border border-saber-green/20">
          <h4 className="text-saber-green font-semibold mb-2">{vehicle.name}</h4>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <p className="text-gray-400"><span className="text-gray-500">Model:</span> {vehicle.model}</p>
            <p className="text-gray-400"><span className="text-gray-500">Manufacturer:</span> {vehicle.manufacturer}</p>
            <p className="text-gray-400"><span className="text-gray-500">Class:</span> {vehicle.vehicle_class}</p>
            <p className="text-gray-400"><span className="text-gray-500">Cost:</span> {vehicle.cost_in_credits} credits</p>
            <p className="text-gray-400"><span className="text-gray-500">Length:</span> {vehicle.length} m</p>
            <p className="text-gray-400"><span className="text-gray-500">Crew:</span> {vehicle.crew}</p>
            <p className="text-gray-400"><span className="text-gray-500">Passengers:</span> {vehicle.passengers}</p>
            <p className="text-gray-400"><span className="text-gray-500">Max Speed:</span> {vehicle.max_atmosphering_speed}</p>
          </div>
        </div>
      );
    }

    if (type === 'species') {
      const species = item as Species;
      return (
        <div key={index} className="bg-sw-dark rounded-lg p-4 border border-saber-purple/20">
          <h4 className="text-saber-purple font-semibold mb-2">{species.name}</h4>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <p className="text-gray-400"><span className="text-gray-500">Classification:</span> {species.classification}</p>
            <p className="text-gray-400"><span className="text-gray-500">Designation:</span> {species.designation}</p>
            <p className="text-gray-400"><span className="text-gray-500">Avg Height:</span> {species.average_height} cm</p>
            <p className="text-gray-400"><span className="text-gray-500">Avg Lifespan:</span> {species.average_lifespan} yrs</p>
            <p className="text-gray-400"><span className="text-gray-500">Language:</span> {species.language}</p>
            <p className="text-gray-400"><span className="text-gray-500">Skin Colors:</span> {species.skin_colors}</p>
            <p className="text-gray-400"><span className="text-gray-500">Hair Colors:</span> {species.hair_colors}</p>
            <p className="text-gray-400"><span className="text-gray-500">Eye Colors:</span> {species.eye_colors}</p>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={closeModal}
      />
      <div className={`relative bg-gray-900 rounded-lg w-full max-w-4xl max-h-[80vh] mx-4 overflow-hidden border border-${config.color}/30`}>
        <div className={`p-4 border-b border-${config.color}/30`}>
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className={`text-xl font-bold text-${config.color} font-starwars tracking-wider`}>
                {config.title}
              </h2>
              <p className="text-gray-400 text-sm">{filmTitle}</p>
            </div>
            <button
              onClick={closeModal}
              className="text-gray-400 hover:text-saber-red transition-colors p-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          {!loading && data.length > 0 && (
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={config.placeholder}
              className={`w-full px-3 py-2 bg-sw-dark border border-${config.color}/30 rounded-lg
                        text-${config.color} placeholder-gray-600 text-sm
                        focus:outline-none focus:border-${config.color} transition-all`}
            />
          )}
        </div>

        <div className="p-4 overflow-y-auto max-h-[calc(80vh-140px)]">
          {loading && (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-saber-yellow border-t-transparent" />
            </div>
          )}

          {error && (
            <div className="text-center py-12 text-saber-red">
              {error}
            </div>
          )}

          {!loading && !error && filteredData.length === 0 && debouncedSearch && (
            <div className="text-center py-12 text-gray-400">
              No results found for "{debouncedSearch}"
            </div>
          )}

          {!loading && !error && filteredData.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredData.map((item, index) => renderItem(item, index))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
