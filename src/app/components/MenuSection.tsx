import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

type MenuItem = {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  rating: number;
  popularity: string;
};

const menuData = {
  teas: [
    {
      id: 1,
      name: 'Horlicks',
      description: 'Classic malted health drink',
      price: '₹40',
      image: 'https://images.unsplash.com/photo-1623671100816-fa8bc447e37c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      rating: 4.7,
      popularity: 'Popular'
    },
    {
      id: 2,
      name: 'Boost',
      description: 'Energy boosting malted drink',
      price: '₹45',
      image: 'https://images.unsplash.com/photo-1619581073186-5b4ae1b0caad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      rating: 4.6,
      popularity: 'Energizing'
    },
    {
      id: 3,
      name: 'Tea',
      description: 'Classic Indian masala chai',
      price: '₹30',
      image: 'https://images.unsplash.com/photo-1646294567230-b56cb0cd1f5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      rating: 4.9,
      popularity: 'Bestseller'
    },
    {
      id: 4,
      name: 'Badam Tea',
      description: 'Almond-infused aromatic tea',
      price: '₹50',
      image: 'https://images.unsplash.com/photo-1579622306443-7c6a19997a9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      rating: 4.8,
      popularity: 'Premium'
    },
    {
      id: 5,
      name: 'Pista Tea',
      description: 'Pistachio flavored special tea',
      price: '₹50',
      image: 'https://images.unsplash.com/photo-1628702773947-1bcd12856811?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      rating: 4.7,
      popularity: 'Exotic'
    },
    {
      id: 6,
      name: 'Black Tea',
      description: 'Strong traditional black tea',
      price: '₹25',
      image: 'https://images.unsplash.com/photo-1623671100816-fa8bc447e37c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      rating: 4.5,
      popularity: 'Classic'
    }
  ],
  coffees: [
    {
      id: 7,
      name: 'Filter Coffee',
      description: 'Authentic South Indian filter kaapi',
      price: '₹50',
      image: 'https://images.unsplash.com/photo-1668236482744-b48b28650f12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      rating: 4.9,
      popularity: 'Bestseller'
    },
    {
      id: 8,
      name: 'South Indian Strong Coffee',
      description: 'Bold and rich traditional kaapi',
      price: '₹60',
      image: '/assets/south indian strong coffee.jpg',
      rating: 4.8,
      popularity: 'Strong'
    },
    {
      id: 9,
      name: 'Chocolate Coffee',
      description: 'Coffee blended with chocolate',
      price: '₹70',
      image: '/assets/chocolate coffee.jpg',
      rating: 4.7,
      popularity: 'Sweet'
    },
    {
      id: 10,
      name: 'Cold Coffee',
      description: 'Chilled coffee with ice cream',
      price: '₹80',
      image: 'https://images.unsplash.com/photo-1758387941825-a6ecaec9c14d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      rating: 4.9,
      popularity: 'Refreshing'
    }
  ],
  milkshakes: [
    {
      id: 11,
      name: 'Chocolate Milkshake',
      description: 'Rich chocolate blended perfection',
      price: '₹90',
      image: 'https://images.unsplash.com/photo-1653122025865-5e75e63cf4ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      rating: 4.9,
      popularity: 'Popular'
    },
    {
      id: 12,
      name: 'Strawberry Milkshake',
      description: 'Fresh strawberry cream shake',
      price: '₹85',
      image: 'https://images.unsplash.com/photo-1595981266586-1541a5a4307f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      rating: 4.8,
      popularity: 'Fruity'
    },
    {
      id: 13,
      name: 'Mango Milkshake',
      description: 'Creamy mango shake delight',
      price: '₹95',
      image: 'https://images.unsplash.com/photo-1775708838877-a3b8d7383c31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      rating: 4.9,
      popularity: 'Bestseller'
    },
    {
      id: 14,
      name: 'Oreo Milkshake',
      description: 'Cookies and cream heaven',
      price: '₹100',
      image: 'https://images.unsplash.com/photo-1767114915915-4433437ac280?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      rating: 4.8,
      popularity: 'Indulgent'
    },
    {
      id: 15,
      name: 'Dry Fruit Milkshake',
      description: 'Healthy dry fruits blend',
      price: '₹110',
      image: 'https://images.unsplash.com/photo-1603903631623-3a1f769e45cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      rating: 4.7,
      popularity: 'Premium'
    },
    {
      id: 16,
      name: 'Vanilla Milkshake',
      description: 'Classic vanilla ice cream shake',
      price: '₹80',
      image: 'https://images.unsplash.com/photo-1653122025865-5e75e63cf4ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      rating: 4.6,
      popularity: 'Classic'
    }
  ],
  juices: [
    {
      id: 17,
      name: 'Mango Juice',
      description: 'Fresh seasonal mango juice',
      price: '₹70',
      image: 'https://images.unsplash.com/photo-1697642452436-9c40773cbcbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      rating: 4.9,
      popularity: 'Bestseller'
    },
    {
      id: 18,
      name: 'Watermelon Juice',
      description: 'Refreshing watermelon cooler',
      price: '₹60',
      image: 'https://images.unsplash.com/photo-1775184528416-e8059cc84a93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      rating: 4.8,
      popularity: 'Refreshing'
    },
    {
      id: 19,
      name: 'Mosambi Juice',
      description: 'Sweet lime fresh juice',
      price: '₹50',
      image: 'https://images.unsplash.com/photo-1726452842906-03016f8af556?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      rating: 4.7,
      popularity: 'Fresh'
    },
    {
      id: 20,
      name: 'Orange Juice',
      description: 'Hand-squeezed orange juice',
      price: '₹55',
      image: 'https://images.unsplash.com/photo-1719239948819-0afeced16184?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      rating: 4.8,
      popularity: 'Classic'
    },
    {
      id: 21,
      name: 'Pineapple Juice',
      description: 'Tropical pineapple goodness',
      price: '₹65',
      image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      rating: 4.7,
      popularity: 'Tropical'
    },
    {
      id: 22,
      name: 'Pomegranate Juice',
      description: 'Antioxidant-rich pomegranate',
      price: '₹80',
      image: 'https://images.unsplash.com/photo-1764403713643-2448bd25f884?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      rating: 4.9,
      popularity: 'Healthy'
    }
  ]
};

export default function MenuSection() {
  const [activeTab, setActiveTab] = useState<keyof typeof menuData>('teas');
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  const tabs = [
    { key: 'teas', label: 'Indian Tea Specials', icon: '🍵' },
    { key: 'coffees', label: 'Indian Desi Coffees', icon: '☕' },
    { key: 'milkshakes', label: 'Desi Milkshakes', icon: '🥛' },
    { key: 'juices', label: 'Desi Fruit Juices', icon: '🥤' }
  ] as const;

  return (
    <section id="menu" className="py-20 bg-gradient-to-b from-[#FFF3E0] to-[#f5e6d3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl text-[#7B2D26] mb-4">Our Menu</h2>
          <p className="text-lg text-[#4E342E] max-w-2xl mx-auto">
            Explore our authentic Indian beverages and handcrafted delights
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center mb-12 flex-wrap gap-4">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-6 py-3 rounded-full transition-all duration-300 flex items-center gap-2 ${
                activeTab === tab.key
                  ? 'bg-[#FF9933] text-white shadow-lg transform scale-105'
                  : 'bg-white text-[#4E342E] hover:bg-[#FF9933]/20 border border-[#FF9933]/30'
              }`}
            >
              <span className="text-xl">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {menuData[activeTab].map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
                className="relative bg-white rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
              >
                <div className="relative h-64 overflow-hidden">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute top-3 right-3 bg-[#FF9933] text-white px-3 py-1 rounded-full text-sm">
                    {item.popularity}
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-xl text-[#7B2D26] mb-2">{item.name}</h3>
                  <p className="text-[#4E342E]/70 mb-4 text-sm">{item.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl text-[#2E7D32]">{item.price}</span>
                    <div className="flex items-center gap-1">
                      <Star size={18} fill="#FF9933" className="text-[#FF9933]" />
                      <span className="text-[#4E342E]">{item.rating}</span>
                    </div>
                  </div>
                </div>

                {/* Hover Overlay */}
                <AnimatePresence>
                  {hoveredItem === item.id && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-gradient-to-br from-[#7B2D26]/95 to-[#4E342E]/95 flex flex-col items-center justify-center p-6 text-center"
                    >
                      <h3 className="text-2xl text-white mb-3">{item.name}</h3>
                      <p className="text-white/90 mb-4">{item.description}</p>
                      <div className="flex items-center gap-2 mb-4">
                        <Star size={20} fill="#FF9933" className="text-[#FF9933]" />
                        <span className="text-white text-lg">{item.rating} / 5.0</span>
                      </div>
                      <span className="text-3xl text-[#FF9933] mb-4">{item.price}</span>
                      <button className="bg-[#FF9933] text-white px-6 py-2 rounded-full hover:bg-[#e88a2e] transition-colors">
                        Order Now
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
