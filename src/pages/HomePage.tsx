import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SearchBar from '../components/SearchBar';
import DoctorCard from '../components/DoctorCard';

interface Doctor {
  id: number;
  name: string;
  specialty: string;
  location: string;
  rating: number;
  reviews: number;
  image: string;
  availableToday: boolean;
  nextAvailable: string;
  price: number;
}

const HomePage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const mockDoctors: Doctor[] = [
    {
      id: 1,
      name: 'Dr. Ahmed Benali',
      specialty: 'Médecine générale',
      location: 'Alger Centre',
      rating: 4.8,
      reviews: 124,
      image: 'https://source.unsplash.com/400x400/?doctor,medical',
      availableToday: true,
      nextAvailable: 'Aujourd\'hui, 14h30',
      price: 2500,
    },
    {
      id: 2,
      name: 'Dr. Fatima Zohra',
      specialty: 'Cardiologie',
      location: 'Hydra',
      rating: 4.9,
      reviews: 89,
      image: 'https://source.unsplash.com/400x400/?doctor,female',
      availableToday: true,
      nextAvailable: 'Aujourd\'hui, 16h00',
      price: 3500,
    },
    {
      id: 3,
      name: 'Dr. Mohamed Larbi',
      specialty: 'Dermatologie',
      location: 'Bologhine',
      rating: 4.7,
      reviews: 156,
      image: 'https://source.unsplash.com/400x400/?doctor,professional',
      availableToday: false,
      nextAvailable: 'Demain, 10h00',
      price: 3000,
    },
    {
      id: 4,
      name: 'Dr. Samira Khelil',
      specialty: 'Pédiatrie',
      location: 'Bab Ezzouar',
      rating: 4.9,
      reviews: 203,
      image: 'https://source.unsplash.com/400x400/?doctor,woman',
      availableToday: true,
      nextAvailable: 'Aujourd\'hui, 15h30',
      price: 2800,
    },
    {
      id: 5,
      name: 'Dr. Karim Bensaid',
      specialty: 'Ophtalmologie',
      location: 'El Biar',
      rating: 4.6,
      reviews: 98,
      image: 'https://source.unsplash.com/400x400/?doctor,man',
      availableToday: false,
      nextAvailable: 'Demain, 14h00',
      price: 4000,
    },
    {
      id: 6,
      name: 'Dr. Leila Amrani',
      specialty: 'Gynécologie',
      location: 'Sidi Yahia',
      rating: 4.8,
      reviews: 167,
      image: 'https://source.unsplash.com/400x400/?doctor,healthcare',
      availableToday: true,
      nextAvailable: 'Aujourd\'hui, 11h00',
      price: 3200,
    },
  ];

  const filteredDoctors = mockDoctors.filter(
    (doctor) =>
      doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doctor.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] via-[#E6E6FA] to-[#ADD8E6]">
      <Header />

      <main className="pt-24 pb-12">
        <section id="accueil" className="container mx-auto px-4 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl md:text-6xl font-bold text-gray-800 mb-4"
            >
              Prenez rendez-vous avec votre{' '}
              <span className="bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] bg-clip-text text-transparent">
                médecin
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl text-gray-600 max-w-2xl mx-auto"
            >
              Trouvez rapidement un professionnel de santé près de chez vous et
              réservez votre consultation en quelques clics
            </motion.p>
          </motion.div>

          <SearchBar onSearch={handleSearch} />
        </section>

        <section id="recherche" className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              Médecins disponibles
            </h2>
            <p className="text-gray-600">
              {filteredDoctors.length} médecin{filteredDoctors.length > 1 ? 's' : ''} trouvé{filteredDoctors.length > 1 ? 's' : ''}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDoctors.map((doctor, index) => (
              <DoctorCard key={doctor.id} doctor={doctor} index={index} />
            ))}
          </div>

          {filteredDoctors.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-xl text-gray-600 mb-4">
                Aucun médecin trouvé pour votre recherche
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSearchQuery('')}
                className="px-6 py-3 bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] text-white font-semibold rounded-xl shadow-lg"
              >
                Réinitialiser la recherche
              </motion.button>
            </motion.div>
          )}
        </section>

        <section className="container mx-auto px-4 mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl shadow-2xl p-8 md:p-12"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: '⚡',
                  title: 'Rapide',
                  description:
                    'Réservez votre consultation en moins de 2 minutes',
                },
                {
                  icon: '🔔',
                  title: 'Rappels automatiques',
                  description:
                    'Recevez des notifications SMS et email pour vos rendez-vous',
                },
                {
                  icon: '✅',
                  title: 'Fiable',
                  description:
                    'Plus de 10 000 consultations réalisées avec succès',
                },
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="text-center"
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="text-5xl mb-4"
                  >
                    {feature.icon}
                  </motion.div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;
