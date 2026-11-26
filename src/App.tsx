import React, { useState, useEffect, useRef } from 'react';
import { PLANTS } from './data/plants';
import { Plant } from './types';
import { Search, Heart, X, Droplets, Sun, Wind, Thermometer, ShieldCheck, Sparkles, Flower2, Leaf } from 'lucide-react';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('recovery_blossom_favs');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
  const [filterFavOnly, setFilterFavOnly] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('recovery_blossom_favs', JSON.stringify(favorites));
    } catch {}
  }, [favorites]);

  const toggleFavorite = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setFavorites(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const filteredPlants = PLANTS.filter(plant => {
    const matchesSearch = 
      plant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      plant.scientificName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      plant.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      plant.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesFav = filterFavOnly ? favorites[plant.id] : true;
    return matchesSearch && matchesFav;
  });

  return (
    <div className="min-h-dvh bg-[#F4F7F4] text-[#1C3A27] font-sans antialiased selection:bg-[#FF6B4A] selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-[#1C3A27]/95 backdrop-blur-md text-white border-b border-[#2D5A3F]/50 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#FF6B4A] flex items-center justify-center shadow-md shadow-[#FF6B4A]/20">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                Recovery Blossom
              </h1>
              <p className="text-xs text-[#A3C1AD] font-medium">Curated Indoor Botanical Showcase</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setFilterFavOnly(!filterFavOnly)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium flex items-center gap-2 transition-all duration-200 border ${
                filterFavOnly
                  ? 'bg-[#FF6B4A] text-white border-[#FF6B4A] shadow-md shadow-[#FF6B4A]/20'
                  : 'bg-[#2D5A3F]/50 text-[#E8F0EA] border-[#3E7352] hover:bg-[#3E7352]'
              }`}
            >
              <Heart className={`w-4 h-4 ${filterFavOnly ? 'fill-current text-white' : 'text-[#FF6B4A]'}`} />
              <span>Favorites</span>
              {Object.values(favorites).filter(Boolean).length > 0 && (
                <span className="w-5 h-5 rounded-full bg-white text-[#1C3A27] font-bold text-xs flex items-center justify-center">
                  {Object.values(favorites).filter(Boolean).length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="relative bg-[#1C3A27] text-white overflow-hidden py-14 sm:py-20 px-4 sm:px-6">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#FF6B4A_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2D5A3F] border border-[#3E7352] text-[#FF6B4A] text-xs sm:text-sm font-semibold mb-6 shadow-sm">
            <Sparkles className="w-4 h-4" />
            <span>Botanical Sanctuary Collection</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 text-white">
            Bring Serenity Into Your Space
          </h2>
          <p className="text-base sm:text-lg text-[#A3C1AD] max-w-2xl mx-auto font-normal leading-relaxed mb-8">
            Explore our handpicked selection of resilient indoor houseplants designed to purify your air, elevate your interior, and restore calm to your daily rhythm.
          </p>

          {/* Search Box */}
          <div className="max-w-xl mx-auto relative">
            <div className="absolute inset-y-0 start-0 ps-4 flex items-center pointer-events-none text-stone-400">
              <Search className="w-5 h-5 text-[#A3C1AD]" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by plant name, botanical term, or tag (e.g. Tropical, Easy)..."
              className="w-full ps-11 pe-4 py-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-[#A3C1AD] focus:outline-none focus:ring-2 focus:ring-[#FF6B4A] focus:border-transparent text-sm sm:text-base shadow-lg transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 end-0 pe-4 flex items-center text-[#A3C1AD] hover:text-white text-xs font-semibold"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Main Showcase Grid */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#1C3A27]">
              {filterFavOnly ? 'Favorite Plants' : 'Featured Collection'}
            </h3>
            <p className="text-sm text-stone-600 mt-0.5">
              Showing {filteredPlants.length} of {PLANTS.length} botanical varieties
            </p>
          </div>
          {filterFavOnly && (
            <button
              onClick={() => setFilterFavOnly(false)}
              className="text-xs font-semibold text-[#FF6B4A] hover:underline"
            >
              Show all plants
            </button>
          )}
        </div>

        {filteredPlants.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-stone-200 shadow-sm max-w-md mx-auto my-8">
            <div className="w-16 h-16 bg-[#F4F7F4] rounded-full flex items-center justify-center mx-auto mb-4 text-[#1C3A27]">
              <Flower2 className="w-8 h-8 text-[#FF6B4A]" />
            </div>
            <h4 className="text-lg font-bold text-[#1C3A27] mb-2">No plants found</h4>
            <p className="text-sm text-stone-600 mb-6">
              {filterFavOnly 
                ? "You haven't added any favorites yet. Click the heart icon on any plant card to save it here."
                : `We couldn't find any matches for "${searchQuery}". Try checking your spelling or searching for another tag.`}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setFilterFavOnly(false);
              }}
              className="px-5 py-2.5 rounded-xl bg-[#1C3A27] text-white text-sm font-medium hover:bg-[#2D5A3F] transition-colors"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPlants.map((plant) => {
              const isFav = !!favorites[plant.id];
              return (
                <div
                  key={plant.id}
                  onClick={() => setSelectedPlant(plant)}
                  className="group bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-xl hover:border-[#1C3A27]/20 transition-all duration-300 flex flex-col cursor-pointer transform hover:-translate-y-1"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                    <img
                      src={plant.imageUrl}
                      alt={plant.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
                    
                    <div className="absolute top-3.5 start-3.5">
                      <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#1C3A27] text-xs font-semibold shadow-sm">
                        {plant.category}
                      </span>
                    </div>

                    <button
                      onClick={(e) => toggleFavorite(plant.id, e)}
                      aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
                      className={`absolute top-3.5 end-3.5 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-200 shadow-md ${
                        isFav 
                          ? 'bg-[#FF6B4A] text-white scale-110' 
                          : 'bg-white/80 text-stone-700 hover:bg-white hover:text-[#FF6B4A]'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${isFav ? 'fill-current text-white' : ''}`} />
                    </button>

                    <div className="absolute bottom-3.5 start-3.5 end-3.5 flex items-center justify-between text-white">
                      <span className="text-sm font-medium italic opacity-90">{plant.scientificName}</span>
                      <span className="px-2.5 py-1 rounded-lg bg-[#1C3A27]/80 backdrop-blur-md text-xs font-bold text-white">
                        {plant.price}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                          plant.difficulty === 'Easy' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {plant.difficulty} Care
                        </span>
                        <span className="text-xs text-stone-500">• {plant.lightNeeds}</span>
                      </div>

                      <h4 className="text-xl font-bold text-[#1C3A27] group-hover:text-[#FF6B4A] transition-colors mb-2">
                        {plant.name}
                      </h4>
                      <p className="text-stone-600 text-sm leading-relaxed mb-4 line-clamp-2">
                        {plant.description}
                      </p>
                    </div>

                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {plant.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 rounded-lg bg-[#F4F7F4] text-[#1C3A27] text-xs font-medium border border-[#E2EBE2]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-sm font-semibold text-[#1C3A27]">
                        <span className="group-hover:translate-x-1 transition-transform inline-flex items-center gap-1.5 text-[#FF6B4A]">
                          View Care Guide & Details →
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#1C3A27] text-[#A3C1AD] py-12 px-4 sm:px-6 border-t border-[#2D5A3F] mt-20">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-start">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FF6B4A] flex items-center justify-center text-white">
              <Leaf className="w-5 h-5" />
            </div>
            <div>
              <span className="text-white font-bold text-lg">Recovery Blossom</span>
              <p className="text-xs text-[#A3C1AD]">Brought to life with care and greenery.</p>
            </div>
          </div>
          <p className="text-xs text-[#A3C1AD]">
            © {new Date().getFullYear()} Recovery Blossom. All rights reserved. Hosted botanical showcase.
          </p>
        </div>
      </footer>

      {/* Product Detail Modal */}
      {selectedPlant && (
        <PlantDetailModal
          plant={selectedPlant}
          isFavorite={!!favorites[selectedPlant.id]}
          onToggleFavorite={(e) => toggleFavorite(selectedPlant.id, e)}
          onClose={() => setSelectedPlant(null)}
        />
      )}
    </div>
  );
}

interface PlantDetailModalProps {
  plant: Plant;
  isFavorite: boolean;
  onToggleFavorite: (e: React.MouseEvent) => void;
  onClose: () => void;
}

function PlantDetailModal({ plant, isFavorite, onToggleFavorite, onClose }: PlantDetailModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    // Focus modal container for accessibility
    modalRef.current?.focus();

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div 
        ref={modalRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-100 focus:outline-none flex flex-col"
      >
        {/* Modal Header Image */}
        <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full bg-stone-900 overflow-hidden shrink-0">
          <img
            src={plant.imageUrl}
            alt={plant.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="absolute top-4 end-4 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            onClick={onToggleFavorite}
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            className={`absolute top-4 end-16 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-200 shadow-md ${
              isFavorite 
                ? 'bg-[#FF6B4A] text-white scale-110' 
                : 'bg-black/50 text-white hover:bg-[#FF6B4A]'
            }`}
          >
            <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current text-white' : ''}`} />
          </button>

          <div className="absolute bottom-4 start-6 end-6 flex items-end justify-between text-white">
            <div>
              <span className="px-3 py-1 rounded-full bg-[#FF6B4A] text-white text-xs font-semibold mb-2 inline-block shadow-sm">
                {plant.category}
              </span>
              <h3 id="modal-title" className="text-2xl sm:text-3xl font-extrabold text-white">
                {plant.name}
              </h3>
              <p className="text-sm italic text-stone-200">{plant.scientificName}</p>
            </div>
            <div className="text-end">
              <span className="text-2xl font-bold text-white bg-[#1C3A27]/90 px-4 py-1.5 rounded-xl border border-white/20 backdrop-blur-md">
                {plant.price}
              </span>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8 flex-1">
          {/* Overview */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#FF6B4A] mb-2">About this plant</h4>
            <p className="text-stone-700 text-base sm:text-lg leading-relaxed font-normal">
              {plant.fullDescription}
            </p>
          </div>

          {/* Quick specs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#F4F7F4] p-4 rounded-2xl border border-[#E2EBE2]">
            <div>
              <span className="text-xs text-stone-500 block mb-1">Difficulty</span>
              <span className="text-sm font-bold text-[#1C3A27]">{plant.difficulty}</span>
            </div>
            <div>
              <span className="text-xs text-stone-500 block mb-1">Light</span>
              <span className="text-sm font-bold text-[#1C3A27]">{plant.lightNeeds}</span>
            </div>
            <div>
              <span className="text-xs text-stone-500 block mb-1">Water</span>
              <span className="text-sm font-bold text-[#1C3A27]">{plant.waterNeeds}</span>
            </div>
            <div>
              <span className="text-xs text-stone-500 block mb-1">Tags</span>
              <span className="text-sm font-bold text-[#1C3A27]">{plant.tags[0]}</span>
            </div>
          </div>

          {/* Care Instructions */}
          <div>
            <h4 className="text-lg font-bold text-[#1C3A27] mb-4 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#FF6B4A]" />
              <span>Expert Care Guide</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl border border-stone-200 bg-white shadow-sm flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Droplets className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-[#1C3A27] mb-1">Watering Routine</h5>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">{plant.care.watering}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl border border-stone-200 bg-white shadow-sm flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Sun className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-[#1C3A27] mb-1">Sunlight & Placement</h5>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">{plant.care.sunlight}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl border border-stone-200 bg-white shadow-sm flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Wind className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-[#1C3A27] mb-1">Humidity & Air</h5>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">{plant.care.humidity}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl border border-stone-200 bg-white shadow-sm flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Thermometer className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-[#1C3A27] mb-1">Soil & Temperature</h5>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">{plant.care.soil} {plant.care.temperature}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-6 bg-stone-50 border-t border-stone-200 flex items-center justify-between shrink-0">
          <button
            onClick={onToggleFavorite}
            className={`px-4 py-2.5 rounded-xl font-medium text-sm flex items-center gap-2 border transition-colors ${
              isFavorite
                ? 'bg-[#FF6B4A] text-white border-[#FF6B4A]'
                : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current text-white' : 'text-[#FF6B4A]'}`} />
            <span>{isFavorite ? 'Favorited in Sanctuary' : 'Add to Favorites'}</span>
          </button>

          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-[#1C3A27] text-white font-medium text-sm hover:bg-[#2D5A3F] transition-colors"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
}
