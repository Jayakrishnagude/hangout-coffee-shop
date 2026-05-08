import { motion } from "motion/react";

export default function Hero() {
  const scrollToMenu = () => {
    const element = document.getElementById('menu');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen bg-gradient-to-br from-[#FFF3E0] to-[#f5e6d3] flex items-center">
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Side - About Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <p className="text-[#FF9933] tracking-widest uppercase text-sm">ABOUT</p>

            <h1 className="text-6xl md:text-7xl lg:text-8xl font-['Pacifico'] text-[#7B2D26]">
              Hang Out
            </h1>

            <p className="text-2xl md:text-3xl text-[#FF9933]">
              Sip. Relax. Repeat.
            </p>

            <p className="text-lg text-[#4E342E] leading-relaxed max-w-xl">
              Experience the finest premium coffee and handcrafted beverages in a cozy relaxation space.
              From authentic Indian chai to South Indian filter coffee, we bring you the perfect blend of
              tradition and taste. Your perfect hangout spot awaits!
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={scrollToMenu}
                className="bg-[#FF9933] text-white px-8 py-3 rounded-full hover:bg-[#e88a2e] transition-all hover:scale-105 shadow-lg"
              >
                Explore Menu
              </button>
              <button
                onClick={scrollToContact}
                className="bg-[#2E7D32] text-white px-8 py-3 rounded-full hover:bg-[#276d2c] transition-all hover:scale-105 shadow-lg"
              >
                Book Table
              </button>
            </div>

            {/* Featured Menu Categories */}
            <div className="pt-8 grid grid-cols-2 gap-4">
              <div className="bg-white/60 backdrop-blur-sm p-4 rounded-2xl shadow-md hover:shadow-xl transition-all hover:scale-105 cursor-pointer border border-[#FF9933]/20">
                <div className="text-3xl mb-2">☕</div>
                <p className="text-[#7B2D26]">Desi Coffees</p>
                <p className="text-[#4E342E] text-sm">4 varieties</p>
              </div>

              <div className="bg-white/60 backdrop-blur-sm p-4 rounded-2xl shadow-md hover:shadow-xl transition-all hover:scale-105 cursor-pointer border border-[#FF9933]/20">
                <div className="text-3xl mb-2">🍵</div>
                <p className="text-[#7B2D26]">Indian Tea</p>
                <p className="text-[#4E342E] text-sm">6 varieties</p>
              </div>

              <div className="bg-white/60 backdrop-blur-sm p-4 rounded-2xl shadow-md hover:shadow-xl transition-all hover:scale-105 cursor-pointer border border-[#FF9933]/20">
                <div className="text-3xl mb-2">🥤</div>
                <p className="text-[#7B2D26]">Fresh Juices</p>
                <p className="text-[#4E342E] text-sm">6 varieties</p>
              </div>

              <div className="bg-white/60 backdrop-blur-sm p-4 rounded-2xl shadow-md hover:shadow-xl transition-all hover:scale-105 cursor-pointer border border-[#FF9933]/20">
                <div className="text-3xl mb-2">🥛</div>
                <p className="text-[#7B2D26]">Milkshakes</p>
                <p className="text-[#4E342E] text-sm">6 varieties</p>
              </div>
            </div>
          </motion.div>

          {/* Right Side - 3D Typography & Visual Elements */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative flex items-center justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Large 3D "Hang Out" Text */}
              <div className="relative">
                <h2
                  className="text-7xl md:text-8xl lg:text-9xl font-['Pacifico'] text-[#FF9933] relative"
                  style={{
                    textShadow: `
                      3px 3px 0 #7B2D26,
                      6px 6px 0 #4E342E,
                      9px 9px 20px rgba(0,0,0,0.3)
                    `
                  }}
                >
                  Hang
                </h2>
                <h2
                  className="text-7xl md:text-8xl lg:text-9xl font-['Pacifico'] text-[#7B2D26] relative -mt-4"
                  style={{
                    textShadow: `
                      3px 3px 0 #2E7D32,
                      6px 6px 0 #4E342E,
                      9px 9px 20px rgba(0,0,0,0.3)
                    `
                  }}
                >
                  Out
                </h2>
              </div>

              {/* Decorative Elements */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 5, 0]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -top-8 -right-8 text-6xl"
              >
                ☕
              </motion.div>

              <motion.div
                animate={{
                  y: [0, 10, 0],
                  rotate: [0, -5, 0]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
                className="absolute bottom-0 -left-12 text-5xl"
              >
                🍵
              </motion.div>

              <motion.div
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
                className="absolute top-1/2 -right-16 text-4xl"
              >
                ☕
              </motion.div>

              {/* Mandala/Rangoli Pattern */}
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] opacity-10">
                <svg viewBox="0 0 200 200" className="w-full h-full">
                  <circle cx="100" cy="100" r="80" fill="none" stroke="#FF9933" strokeWidth="2" />
                  <circle cx="100" cy="100" r="60" fill="none" stroke="#7B2D26" strokeWidth="2" />
                  <circle cx="100" cy="100" r="40" fill="none" stroke="#2E7D32" strokeWidth="2" />
                  <circle cx="100" cy="100" r="20" fill="none" stroke="#FF9933" strokeWidth="2" />
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                    <line
                      key={angle}
                      x1="100"
                      y1="100"
                      x2={100 + 80 * Math.cos((angle * Math.PI) / 180)}
                      y2={100 + 80 * Math.sin((angle * Math.PI) / 180)}
                      stroke="#4E342E"
                      strokeWidth="1.5"
                    />
                  ))}
                </svg>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}