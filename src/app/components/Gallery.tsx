import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function Gallery() {
  const images = [
    {
      url: 'https://images.unsplash.com/photo-1623671100816-fa8bc447e37c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      alt: 'Indian cutting chai'
    },
    {
      url: 'https://images.unsplash.com/photo-1668236482744-b48b28650f12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      alt: 'South Indian filter coffee'
    },
    {
      url: 'https://images.unsplash.com/photo-1758387941825-a6ecaec9c14d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      alt: 'Filter coffee in traditional tumbler'
    },
    {
      url: 'https://images.unsplash.com/photo-1697642452436-9c40773cbcbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      alt: 'Fresh mango juice'
    },
    {
      url: 'https://images.unsplash.com/photo-1775184528416-e8059cc84a93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      alt: 'Watermelon juice fresh'
    },
    {
      url: 'https://images.unsplash.com/photo-1653122025865-5e75e63cf4ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      alt: 'Chocolate milkshake'
    },
    {
      url: 'https://images.unsplash.com/photo-1767114915915-4433437ac280?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      alt: 'Dry fruit milkshake'
    },
    {
      url: 'https://images.unsplash.com/photo-1589301773859-bb024d3ad558?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      alt: 'Indian samosa snacks'
    },
    {
      url: 'https://images.unsplash.com/photo-1732519970445-8f2d6998961f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      alt: 'Samosa with chai'
    },
    {
      url: 'https://images.unsplash.com/photo-1619581073186-5b4ae1b0caad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      alt: 'Traditional chai in clay cups'
    },
    {
      url: 'https://images.unsplash.com/photo-1726452842906-03016f8af556?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      alt: 'Fresh mosambi juice'
    },
    {
      url: 'https://images.unsplash.com/photo-1775708838877-a3b8d7383c31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      alt: 'Strawberry milkshake'
    }
  ];

  return (
    <section id="gallery" className="py-20 bg-gradient-to-b from-[#FFF3E0] to-[#f5e6d3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl text-[#7B2D26] mb-4">Gallery</h2>
          <p className="text-lg text-[#4E342E] max-w-2xl mx-auto">
            Authentic Indian beverages and delicious snacks
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="relative h-64 overflow-hidden rounded-2xl shadow-lg group cursor-pointer border border-[#FF9933]/20"
            >
              <ImageWithFallback
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#7B2D26]/70 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-center pb-4">
                <p className="text-white text-sm">{image.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
