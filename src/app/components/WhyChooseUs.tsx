import { motion } from 'motion/react';
import { Clock, Award, Users, Sparkles } from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: Clock,
      title: 'Always Fresh',
      description: 'Made fresh to order with premium ingredients'
    },
    {
      icon: Award,
      title: 'Authentic Taste',
      description: 'Traditional Indian flavors and recipes'
    },
    {
      icon: Users,
      title: 'Friendly Service',
      description: 'Warm hospitality that makes you feel at home'
    },
    {
      icon: Sparkles,
      title: 'Cozy Ambiance',
      description: 'Perfect hangout spot for friends and family'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-[#7B2D26] to-[#4E342E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl text-[#FF9933] mb-4">Why Choose Us</h2>
          <p className="text-lg text-[#FFF3E0] max-w-2xl mx-auto">
            Discover what makes Hang Out the perfect choice for your daily beverage ritual
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="text-center p-6 bg-white/10 rounded-2xl backdrop-blur-sm hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2 border border-[#FF9933]/20"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#FF9933] rounded-full mb-4">
                <reason.icon className="text-white" size={32} />
              </div>
              <h3 className="text-xl text-[#FF9933] mb-3">{reason.title}</h3>
              <p className="text-[#FFF3E0]/80">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
