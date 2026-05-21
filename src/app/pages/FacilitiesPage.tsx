import React from 'react';
import { motion } from 'motion/react';
import { 
  Dumbbell, 
  Heart, 
  Droplets, 
  Sparkles,
  Wind,
  Flame,
  Waves,
  Zap
} from 'lucide-react';
import { Card } from '../components/ui/card';

export function FacilitiesPage() {
  const facilities = [
    {
      icon: Dumbbell,
      title: 'Weight Training Zone',
      description: 'Equipped with 3 machines per exercise to eliminate waiting times and reduce crowding.',
      features: [
        'Free weights and dumbbells (5kg - 50kg)',
        'Smith machines (3 units)',
        'Bench press stations (3 units)',
        'Squat racks (3 units)',
        'Cable machines (3 units)',
        'Leg press machines (3 units)',
      ],
      image: 'https://images.unsplash.com/photo-1653927956711-f2222a45e040?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWlnaHQlMjB0cmFpbmluZyUyMGVxdWlwbWVudHxlbnwxfHx8fDE3NzA2NTI4MTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'from-orange-900/30 to-red-900/30',
      borderColor: 'border-orange-400/50',
      iconColor: 'text-orange-400',
    },
    {
      icon: Heart,
      title: 'Cardio & Fitness Center',
      description: 'State-of-the-art cardiovascular equipment for all fitness levels.',
      features: [
        'Treadmills (3 units)',
        'Elliptical trainers (3 units)',
        'Stationary bikes (3 units)',
        'Rowing machines (3 units)',
        'StairMasters (3 units)',
        'Personal trainers available',
      ],
      image: 'https://images.unsplash.com/photo-1750521280541-bbf9d813a890?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBleGVyY2lzaW5nJTIwZml0bmVzc3xlbnwxfHx8fDE3NzA1OTEzNTJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'from-blue-900/30 to-cyan-900/30',
      borderColor: 'border-blue-400/50',
      iconColor: 'text-blue-400',
    },
    {
      icon: Droplets,
      title: 'Sauna & Steam Room',
      description: 'Premium relaxation facilities to help you recover and rejuvenate.',
      features: [
        'Finnish dry sauna',
        'Turkish steam room',
        'Aromatherapy options',
        'Temperature-controlled rooms',
        'Private changing areas',
        'Complimentary towels',
      ],
      image: 'https://images.unsplash.com/photo-1580628330485-5ff21de29e23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjBzYXVuYSUyMHNwYSUyMGx1eHVyeXxlbnwxfHx8fDE3NzA2NTI4MTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'from-purple-900/30 to-pink-900/30',
      borderColor: 'border-purple-400/50',
      iconColor: 'text-purple-400',
    },
    {
      icon: Sparkles,
      title: 'Jacuzzi & Hydrotherapy',
      description: 'Therapeutic water features for ultimate muscle recovery.',
      features: [
        'Large jacuzzi pool',
        'Hydrotherapy jets',
        'Temperature control',
        'Underwater lighting',
        'Relaxation zone',
        'Post-workout recovery',
      ],
      image: 'https://images.unsplash.com/photo-1612073584622-335da5fadd8a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjBqYWN1enppJTIwd2VsbG5lc3N8ZW58MXx8fHwxNzcwNjUyODE0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'from-teal-900/30 to-emerald-900/30',
      borderColor: 'border-teal-400/50',
      iconColor: 'text-teal-400',
    },
    {
      icon: Wind,
      title: 'Spa & Wellness',
      description: 'Professional spa services for complete mind and body wellness.',
      features: [
        'Professional spa treatments',
        'Relaxation lounges',
        'Aromatherapy sessions',
        'Hot stone therapy',
        'Body scrubs and wraps',
        'Wellness consultations',
      ],
      image: 'https://images.unsplash.com/photo-1737352777897-e22953991a32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXNzYWdlJTIwdGhlcmFweSUyMHNwYXxlbnwxfHx8fDE3NzA2NDc0ODB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'from-green-900/30 to-lime-900/30',
      borderColor: 'border-green-400/50',
      iconColor: 'text-green-400',
    },
    {
      icon: Flame,
      title: 'Massage Therapy',
      description: 'Expert massage therapists to help relieve tension and improve recovery.',
      features: [
        'Sports massage',
        'Deep tissue massage',
        'Swedish massage',
        'Thai massage',
        'Certified therapists',
        'Private treatment rooms',
      ],
      image: 'https://images.unsplash.com/photo-1737352777897-e22953991a32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXNzYWdlJTIwdGhlcmFweSUyMHNwYXxlbnwxfHx8fDE3NzA2NDc0ODB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'from-amber-900/30 to-yellow-900/30',
      borderColor: 'border-amber-400/50',
      iconColor: 'text-amber-400',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            World-Class Facilities
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Experience premium fitness with our state-of-the-art equipment and luxurious amenities. 
            Every exercise station has 3 machines to ensure you never have to wait.
          </p>
        </motion.div>

        {/* Facilities Grid */}
        <div className="space-y-12">
          {facilities.map((facility, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card
                className={`bg-gradient-to-br ${facility.gradient} ${facility.borderColor} border-2 overflow-hidden`}
              >
                <div className="grid md:grid-cols-2 gap-0">
                  {/* Image */}
                  <motion.div
                    className="relative h-64 md:h-auto overflow-hidden"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <img
                      src={facility.image}
                      alt={facility.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
                    <motion.div
                      className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm p-3 rounded-full"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <facility.icon className={`w-8 h-8 ${facility.iconColor}`} />
                    </motion.div>
                  </motion.div>

                  {/* Content */}
                  <div className="p-8">
                    <h2 className="text-3xl font-bold mb-3">{facility.title}</h2>
                    <p className="text-gray-300 mb-6">{facility.description}</p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {facility.features.map((feature, i) => (
                        <motion.div
                          key={i}
                          className="flex items-start gap-2"
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.05 }}
                        >
                          <Zap className={`w-4 h-4 ${facility.iconColor} flex-shrink-0 mt-0.5`} />
                          <span className="text-sm text-gray-300">{feature}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Card className="bg-gradient-to-br from-yellow-900/30 to-orange-900/30 border-yellow-400/50 p-12">
            <h2 className="text-4xl font-bold mb-4">Ready to Experience Excellence?</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join Champion Gym today and enjoy access to all our premium facilities with flexible membership plans.
            </p>
            <motion.a
              href="/pricing"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="inline-block bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-8 py-4 rounded-lg text-lg font-bold hover:shadow-2xl hover:shadow-yellow-400/50 transition-all cursor-pointer">
                View Membership Plans
              </span>
            </motion.a>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
