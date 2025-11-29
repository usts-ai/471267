import React from 'react';
import { motion } from 'framer-motion';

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

interface DoctorCardProps {
  doctor: Doctor;
  index: number;
}

const DoctorCard: React.FC<DoctorCardProps> = ({ doctor, index }) => {
  const stars = Array.from({ length: 5 }, (_, i) => i + 1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer group"
    >
      <div className="relative h-48 bg-gradient-to-br from-[#98FF98] to-[#ADD8E6] overflow-hidden">
        <motion.img
          src={doctor.image}
          alt={doctor.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />
        {doctor.availableToday && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg"
          >
            Disponible aujourd'hui
          </motion.div>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-1">
              {doctor.name}
            </h3>
            <p className="text-[#98FF98] font-medium">{doctor.specialty}</p>
          </div>
        </div>

        <div className="flex items-center space-x-1 mb-3">
          {stars.map((star) => (
            <motion.span
              key={star}
              whileHover={{ scale: 1.2, rotate: 15 }}
              className={`text-lg ${
                star <= doctor.rating ? 'text-yellow-400' : 'text-gray-300'
              }`}
            >
              ★
            </motion.span>
          ))}
          <span className="text-sm text-gray-600 ml-2">
            {doctor.rating} ({doctor.reviews} avis)
          </span>
        </div>

        <div className="flex items-center text-gray-600 mb-4 space-x-2">
          <span>📍</span>
          <span className="text-sm">{doctor.location}</span>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs text-gray-500">Prochain créneau</p>
            <p className="text-sm font-semibold text-gray-800">
              {doctor.nextAvailable}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">Consultation</p>
            <p className="text-lg font-bold text-[#98FF98]">
              {doctor.price} DA
            </p>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full py-3 bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] text-white font-semibold rounded-xl shadow-md hover:shadow-xl transition-all"
        >
          Prendre rendez-vous
        </motion.button>
      </div>
    </motion.div>
  );
};

export default DoctorCard;
