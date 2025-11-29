'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Play, Camera, Film, Calendar, Mail, Phone, MapPin, Award, Users, Clock } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const films = [
    {
      id: 1,
      title: "Umbra Luminii",
      year: 2024,
      category: "Documentar",
      image: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      duration: "95 min"
    },
    {
      id: 2,
      title: "Oraș Invizibil",
      year: 2023,
      category: "Ficțiune",
      image: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      duration: "120 min"
    },
    {
      id: 3,
      title: "Ecouri din Trecut",
      year: 2023,
      category: "Scurt metraj",
      image: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      duration: "28 min"
    },
    {
      id: 4,
      title: "Drumul Spre Nord",
      year: 2024,
      category: "Documentar",
      image: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
      duration: "87 min"
    },
    {
      id: 5,
      title: "Timpul Nostru",
      year: 2022,
      category: "Serie Web",
      image: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
      duration: "8x45 min"
    },
    {
      id: 6,
      title: "Portrete Urbane",
      year: 2024,
      category: "Documentar",
      image: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)",
      duration: "52 min"
    },
  ];

  const equipment = [
    {
      name: "Camere Cinema",
      items: ["RED Komodo 6K", "Sony FX6", "ARRI Alexa Mini", "Blackmagic 6K"],
      price: "de la 500 RON/zi"
    },
    {
      name: "Optică Premium",
      items: ["Sigma Cine FF", "Canon CN-E", "Zeiss CP.3", "Cooke S4"],
      price: "de la 300 RON/zi"
    },
    {
      name: "Iluminat",
      items: ["ARRI SkyPanel", "Aputure 600D", "LED Panel Kit", "Nanlite"],
      price: "de la 200 RON/zi"
    },
    {
      name: "Grip & Support",
      items: ["DJI Ronin 2", "Dana Dolly", "Slider Rhino", "Tripode Sachtler"],
      price: "de la 150 RON/zi"
    },
  ];

  const services = [
    {
      icon: <Film className="w-8 h-8" />,
      title: "Producție Film",
      description: "De la concept la post-producție completă pentru lungmetraje și documentare"
    },
    {
      icon: <Camera className="w-8 h-8" />,
      title: "Producție Video",
      description: "Conținut video pentru branduri, corporate și advertising"
    },
    {
      icon: <Play className="w-8 h-8" />,
      title: "Emisiuni TV",
      description: "Producție multi-cameră pentru emisiuni, talk-show-uri și live events"
    },
  ];

  const menuItems = [
    { href: "#filme", label: "Filme" },
    { href: "#productie", label: "Producție video" },
    { href: "#emisiuni", label: "Emisiuni" },
    { href: "#rental", label: "Rental" },
    { href: "#bilete", label: "Bilete" },
    { href: "#despre", label: "Despre" },
    { href: "#contact", label: "Contacte" },
    { href: "#cronograf", label: "CRONOGRAF" },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-black/90 backdrop-blur-lg border-b border-white/10' : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link href="/" className="font-display text-xl md:text-2xl font-bold tracking-tight">
              OWH STUDIO
            </Link>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-8">
              {menuItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 text-white"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed inset-0 z-40 bg-black lg:hidden"
          >
            <div className="flex flex-col items-center justify-center h-full space-y-8">
              {menuItems.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setMenuOpen(false)}
                  className="text-2xl font-medium text-white hover:text-gray-400 transition-colors"
                >
                  {item.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 md:px-6 pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-blue-900/20" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40" />

        <div className="container mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-display text-4xl md:text-6xl lg:text-8xl font-bold mb-6 leading-tight">
              <span className="block">Creăm povești</span>
              <span className="block gradient-text">care inspiră</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
              Studio de producție cinematografică și video din România. Transformăm viziuni în realitate prin artă vizuală de înaltă calitate.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact"
                className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-all hover:scale-105"
              >
                Începe un proiect
              </a>
              <a
                href="#filme"
                className="px-8 py-4 gradient-border bg-black/50 backdrop-blur-sm font-semibold rounded-full hover:bg-white/10 transition-all"
              >
                Vezi portofoliul
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
          >
            {[
              { number: "150+", label: "Proiecte" },
              { number: "50+", label: "Clienți" },
              { number: "12", label: "Ani experiență" },
              { number: "20+", label: "Premii" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-bold mb-2">{stat.number}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="productie" className="py-20 md:py-32 px-4 md:px-6 relative">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold mb-4">
              Serviciile noastre
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Oferim soluții complete de producție pentru orice tip de proiect vizual
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="gradient-border p-8 md:p-10 rounded-2xl bg-zinc-900/50 backdrop-blur-sm hover:bg-zinc-800/50 transition-all group"
              >
                <div className="text-white mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-400">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Films Archive Section */}
      <section id="filme" className="py-20 md:py-32 px-4 md:px-6 bg-zinc-950/50">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold mb-4">
              Arhiva de filme
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Explorează producțiile noastre premiate din ultimii ani
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {films.map((film, i) => (
              <motion.a
                key={film.id}
                href={`#film-${film.id}`}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group block"
              >
                <div className="relative aspect-[2/3] rounded-2xl overflow-hidden mb-4">
                  <div
                    className="absolute inset-0 transition-transform duration-500 group-hover:scale-110"
                    style={{ background: film.image }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="text-xs font-semibold text-gray-300 mb-2">{film.category}</div>
                    <h3 className="text-xl md:text-2xl font-bold mb-2">{film.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <span>{film.year}</span>
                      <span>•</span>
                      <span>{film.duration}</span>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="w-5 h-5" />
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Rental Section */}
      <section id="rental" className="py-20 md:py-32 px-4 md:px-6">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold mb-4">
              Închiriere echipamente
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Tehnologie cinematografică de ultimă generație pentru proiectul tău
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {equipment.map((cat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="gradient-border p-6 rounded-2xl bg-zinc-900/50 hover:bg-zinc-800/50 transition-all"
              >
                <Camera className="w-8 h-8 mb-4 text-gray-400" />
                <h3 className="text-xl font-bold mb-4">{cat.name}</h3>
                <ul className="space-y-2 mb-6 text-sm text-gray-400">
                  {cat.items.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="text-sm font-semibold text-white">{cat.price}</div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <a
              href="#contact"
              className="inline-block px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-all hover:scale-105"
            >
              Solicită ofertă personalizată
            </a>
          </motion.div>
        </div>
      </section>

      {/* Emissions Section */}
      <section id="emisiuni" className="py-20 md:py-32 px-4 md:px-6 bg-zinc-950/50">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold mb-6">
              Producție emisiuni TV
            </h2>
            <p className="text-gray-400 text-lg mb-12">
              Echipă completă de producție pentru emisiuni live, talk-show-uri, și formate TV originale.
              Studio multi-cameră cu tehnologie broadcast de ultimă generație.
            </p>
            <div className="grid sm:grid-cols-3 gap-8 text-center">
              <div>
                <Award className="w-10 h-10 mx-auto mb-4 text-gray-400" />
                <h3 className="text-xl font-bold mb-2">200+</h3>
                <p className="text-gray-400">Emisiuni produse</p>
              </div>
              <div>
                <Users className="w-10 h-10 mx-auto mb-4 text-gray-400" />
                <h3 className="text-xl font-bold mb-2">5-20</h3>
                <p className="text-gray-400">Persoane în echipă</p>
              </div>
              <div>
                <Clock className="w-10 h-10 mx-auto mb-4 text-gray-400" />
                <h3 className="text-xl font-bold mb-2">Live</h3>
                <p className="text-gray-400">Streaming în direct</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tickets Section */}
      <section id="bilete" className="py-20 md:py-32 px-4 md:px-6">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="gradient-border p-8 md:p-12 rounded-3xl bg-gradient-to-br from-purple-900/20 to-blue-900/20 text-center"
          >
            <Calendar className="w-12 h-12 mx-auto mb-6 text-gray-400" />
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
              Proiecții & Evenimente
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Participă la premierele și proiecțiile speciale ale filmelor noastre.
              Abonează-te la newsletter pentru a fi la curent cu următoarele evenimente.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Adresa ta de email"
                className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/20 focus:border-white/40 outline-none transition-colors"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-all hover:scale-105 whitespace-nowrap"
              >
                Abonează-te
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* CRONOGRAF Section */}
      <section id="cronograf" className="py-20 md:py-32 px-4 md:px-6 bg-zinc-950/50">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold mb-4">
              CRONOGRAF
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Călătoria noastră prin ani de producție cinematografică
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-12">
            {[
              { year: "2024", title: "Extindere internațională", desc: "Colaborări cu studiouri din Europa și premii la festivaluri internaționale" },
              { year: "2023", title: "Studio propriu", desc: "Deschiderea facilității de producție de 500mp cu echipamente de ultimă generație" },
              { year: "2022", title: "Primele premii", desc: "Documentarul 'Timpul Nostru' câștigă premiul publicului la Festivalul de Film Transilvania" },
              { year: "2020", title: "Expansiune servicii", desc: "Lansarea diviziei de închiriere echipamente și producție emisiuni TV" },
              { year: "2018", title: "Primul lungmetraj", desc: "Producția și lansarea primului lungmetraj de ficțiune independent" },
              { year: "2013", title: "Înființare OWH STUDIO", desc: "Start cu producție video comercială și documentare scurte" },
            ].map((milestone, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-12"
              >
                <div className="font-display text-4xl md:text-5xl font-bold text-gray-600 min-w-[120px]">
                  {milestone.year}
                </div>
                <div className="flex-1 gradient-border p-6 rounded-2xl bg-zinc-900/50">
                  <h3 className="text-xl md:text-2xl font-bold mb-2">{milestone.title}</h3>
                  <p className="text-gray-400">{milestone.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="despre" className="py-20 md:py-32 px-4 md:px-6">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold mb-6">
                Despre OWH STUDIO
              </h2>
              <div className="space-y-4 text-gray-400 text-lg">
                <p>
                  Fondat în 2013, OWH STUDIO este un studio de producție cinematografică și video bazat în România,
                  dedicat creării de conținut vizual de excepție care inspiră și conectează audiențe din întreaga lume.
                </p>
                <p>
                  Cu o echipă de profesioniști pasionați și echipamente de ultimă generație, transformăm idei în
                  producții cinematografice memorabile, de la documentare și ficțiune până la conținut comercial
                  și emisiuni TV.
                </p>
                <p>
                  Filosofia noastră se bazează pe storytelling autentic, inovație tehnică și un angajament profund
                  față de excelența artistică în fiecare proiect pe care îl întreprindem.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-6"
            >
              {[
                { icon: <Film />, title: "Producție completă", desc: "De la pre la post-producție" },
                { icon: <Camera />, title: "Echipamente premium", desc: "Tehnologie cinematografică" },
                { icon: <Award />, title: "Echipă premiată", desc: "Profesioniști cu experiență" },
                { icon: <Users />, title: "150+ proiecte", desc: "Clienți mulțumiți" },
              ].map((item, i) => (
                <div key={i} className="gradient-border p-6 rounded-2xl bg-zinc-900/50 text-center">
                  <div className="text-gray-400 mb-4 flex justify-center">{item.icon}</div>
                  <h3 className="font-bold mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-400">{item.desc}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 px-4 md:px-6 bg-zinc-950/50">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold mb-4">
              Hai să creăm împreună
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Suntem pregătiți să discutăm despre proiectul tău și să îl transformăm în realitate
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-white/10">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Email</h3>
                  <a href="mailto:contact@owhstudio.ro" className="text-gray-400 hover:text-white transition-colors">
                    contact@owhstudio.ro
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-white/10">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Telefon</h3>
                  <a href="tel:+40712345678" className="text-gray-400 hover:text-white transition-colors">
                    +40 712 345 678
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-white/10">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Locație</h3>
                  <p className="text-gray-400">
                    Str. Cinematografiei nr. 42<br />
                    București, 010101<br />
                    România
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.form
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div>
                <input
                  type="text"
                  placeholder="Numele tău"
                  className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-white/30 outline-none transition-colors"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-white/30 outline-none transition-colors"
                />
              </div>
              <div>
                <input
                  type="tel"
                  placeholder="Telefon"
                  className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-white/30 outline-none transition-colors"
                />
              </div>
              <div>
                <textarea
                  rows={5}
                  placeholder="Descrie-ne proiectul tău"
                  className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-white/30 outline-none transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-all hover:scale-105"
              >
                Trimite mesajul
              </button>
            </motion.form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 md:px-6 border-t border-white/10">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="font-display text-xl font-bold">OWH STUDIO</div>
            <div className="flex gap-8 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
              <a href="#" className="hover:text-white transition-colors">Facebook</a>
              <a href="#" className="hover:text-white transition-colors">Vimeo</a>
              <a href="#" className="hover:text-white transition-colors">YouTube</a>
            </div>
            <div className="text-sm text-gray-400">
              © 2024 OWH STUDIO. Toate drepturile rezervate.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
