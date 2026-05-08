import { motion } from 'motion/react';
import { Coffee, Heart, Leaf } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function AboutSection() {
  const features = [
    {
      icon: Coffee,
      title: 'Authentic Indian Taste',
      description: 'Traditional recipes passed down through generations'
    },
    {
      icon: Heart,
      title: 'Made with Love',
      description: 'Every drink is crafted with passion and care'
    },
    {
      icon: Leaf,
      title: 'Fresh Ingredients',
      description: 'Using only the freshest and finest quality ingredients'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-[#f5e6d3] to-[#FFF3E0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl border-4 border-[#FF9933]/20">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1668236482744-b48b28650f12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800"
                alt="South Indian filter coffee"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl md:text-6xl text-[#7B2D26] mb-6" style={{ fontFamily: "'Pacifico', cursive" }}>
              About Hang Out
            </h2>
            <p className="text-lg text-[#4E342E] mb-6">
              Founded with a passion for authentic Indian beverages, Hang Out has become
              your neighborhood's favorite destination for traditional chai, filter coffee,
              and handcrafted drinks.
            </p>
            <p className="text-lg text-[#4E342E] mb-8">
              We believe in bringing you the taste of India in every cup. From traditional
              South Indian filter coffee to refreshing fruit juices and creamy milkshakes,
              every drink is made with love and authenticity.
            </p>

            <div className="space-y-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="bg-[#FF9933] p-3 rounded-lg">
                    <feature.icon className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl text-[#7B2D26] mb-2">{feature.title}</h3>
                    <p className="text-[#4E342E]/80">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}