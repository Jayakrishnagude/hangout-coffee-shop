import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'Regular Customer',
      text: 'Best chai spot in town! Full paisa vasool experience. The filter coffee is just like my amma makes.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop'
    },
    {
      name: 'Priya Sharma',
      role: 'College Student',
      text: 'Coffee taste is amazing yaar, ambience is too good. Perfect place to chill with friends after college.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop'
    },
    {
      name: 'Arjun Reddy',
      role: 'Local Resident',
      text: 'Badam tea is next level bro, definitely coming again. Hang Out has proper cozy vibes and tasty drinks.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop'
    },
    {
      name: 'Sneha Patel',
      role: 'Food Blogger',
      text: 'Mango milkshake here is killing it! Service is fast and staff is friendly. Totally recommend this place.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop'
    },
    {
      name: 'Karthik Nair',
      role: 'Working Professional',
      text: 'South Indian coffee is authentic and strong, just the way I like it. Price is also very reasonable.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop'
    },
    {
      name: 'Anjali Deshmukh',
      role: 'Tea Lover',
      text: 'Pista tea is something different yaar, never had it before. Overall good quality drinks and nice atmosphere.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop'
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-[#f5e6d3] to-[#FFF3E0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl text-[#7B2D26] mb-4">What Our Customers Say</h2>
          <p className="text-lg text-[#4E342E] max-w-2xl mx-auto">
            Real reviews from real people who love hanging out here
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 relative border border-[#FF9933]/10"
            >
              <Quote className="absolute top-4 right-4 text-[#FF9933]/20" size={40} />

              <div className="flex items-center gap-4 mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-[#FF9933]"
                />
                <div>
                  <h3 className="text-[#7B2D26]">{testimonial.name}</h3>
                  <p className="text-sm text-[#4E342E]/70">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="#FF9933" className="text-[#FF9933]" />
                ))}
              </div>

              <p className="text-[#4E342E]/80 italic">"{testimonial.text}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
