import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface SearchBarProps {
  onSearch: (query: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');

  const specialties = [
    'Toutes les spécialités',
    'Médecine générale',
    'Cardiologie',
    'Dermatologie',
    'Pédiatrie',
    'Gynécologie',
    'Ophtalmologie',
    'ORL',
    'Neurologie',
    'Orthopédie',
  ];

  const handleSearch = () => {
    onSearch(searchQuery);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="w-full max-w-4xl mx-auto"
    >
      <div className="bg-white rounded-2xl shadow-xl p-4 md:p-6 space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <motion.input
              whileFocus={{ scale: 1.02 }}
              type="text"
              placeholder="Rechercher un médecin..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              className="w-full px-4 py-3 pl-12 rounded-xl border-2 border-[#ADD8E6] focus:border-[#98FF98] focus:outline-none transition-all text-gray-800"
            />
            <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-xl">
              🔍
            </span>
          </div>

          <motion.select
            whileFocus={{ scale: 1.02 }}
            value={selectedSpecialty}
            onChange={(e) => setSelectedSpecialty(e.target.value)}
            className="w-full md:w-64 px-4 py-3 rounded-xl border-2 border-[#ADD8E6] focus:border-[#98FF98] focus:outline-none transition-all text-gray-800 bg-white"
          >
            {specialties.map((specialty) => (
              <option key={specialty} value={specialty}>
                {specialty}
              </option>
            ))}
          </motion.select>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSearch}
            className="px-6 py-3 bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            Rechercher
          </motion.button>
        </div>

        <div className="flex flex-wrap gap-2">
          {specialties.slice(1, 6).map((specialty) => (
            <motion.button
              key={specialty}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setSelectedSpecialty(specialty);
                onSearch('');
              }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedSpecialty === specialty
                  ? 'bg-[#98FF98] text-white shadow-md'
                  : 'bg-[#F5F5F5] text-gray-700 hover:bg-[#ADD8E6]'
              }`}
            >
              {specialty}
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default SearchBar;
