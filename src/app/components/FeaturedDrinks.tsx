import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function FeaturedDrinks() {
  const featured = [
    {
      name: 'South Indian Filter Coffee',
      description: 'Our signature drink - Authentic filter kaapi brewed to perfection in traditional style',
      price: '₹60',
      image: 'https://images.unsplash.com/photo-1668236482744-b48b28650f12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      badge: 'Bestseller'
    },
    {
      name: 'Mango Milkshake',
      description: 'Summer special - Fresh seasonal mangoes blended with creamy vanilla ice cream',
      price: '₹95',
      image: 'https://images.unsplash.com/photo-1697642452436-9c40773cbcbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      badge: 'Summer Special'
    },
    {
      name: 'Masala Chai',
      description: 'Traditional favorite - Perfectly spiced Indian tea with aromatic herbs and spices',
      price: '₹30',
      image: 'https://images.unsplash.com/photo-1623671100816-fa8bc447e37c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      badge: 'Customer Favorite'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-[#FFF3E0] to-[#f5e6d3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl text-[#7B2D26] mb-4">Featured Drinks</h2>
          <p className="text-lg text-[#4E342E] max-w-2xl mx-auto">
            Hand-picked favorites that our customers can't get enough of
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((drink, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.15 }}
              className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-[#FF9933]/20"
            >
              <div className="relative h-80 overflow-hidden">
                <ImageWithFallback
                  src={drink.image}
                  alt={drink.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#7B2D26] via-[#7B2D26]/50 to-transparent"></div>

                <div className="absolute top-4 right-4 bg-[#FF9933] text-white px-4 py-2 rounded-full shadow-lg">
                  {drink.badge}
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl text-white mb-2">{drink.name}</h3>
                  <p className="text-white/90 mb-4">{drink.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-3xl text-[#FF9933]">{drink.price}</span>
                    <button className="bg-[#FF9933] text-white px-6 py-2 rounded-full hover:bg-[#e88a2e] transition-all duration-300 transform hover:scale-105">
                      Order Now
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
