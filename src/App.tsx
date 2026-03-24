import { motion } from 'motion/react';
import { BookOpen, CheckCircle2, Globe, Heart, Instagram, Linkedin, Mail, MapPin, Menu, ShoppingCart, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from './utils';

const BRAZIL_LINK = "https://loja.uiclap.com/titulo/ua155478/";
const AMAZON_LINK = "https://www.amazon.com/dp/989355487X";
const MOZAMBIQUE_LINK = "https://wa.link/o4o5kh";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'O Livro', href: '#o-livro' },
    { name: 'Brasil', href: '#brasil' },
    { name: 'Autora', href: '#autora' },
    { name: 'Comprar', href: '#comprar' },
  ];

  return (
    <div className="min-h-screen selection:bg-accent/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-bg-warm/80 backdrop-blur-md border-b border-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-serif font-bold text-primary tracking-tight">
                Ivete Meque
              </span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-primary/70 hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#comprar"
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-full shadow-sm text-white bg-primary hover:bg-primary/90 transition-all"
              >
                Comprar Agora
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-primary p-2"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <motion.div
          initial={false}
          animate={isMenuOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
          className="md:hidden overflow-hidden bg-bg-warm border-b border-primary/5"
        >
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-4 text-base font-medium text-primary/70 hover:text-primary border-b border-primary/5 last:border-0"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#comprar"
              onClick={() => setIsMenuOpen(false)}
              className="block w-full text-center px-4 py-3 mt-4 text-base font-medium rounded-full text-white bg-primary"
            >
              Comprar Agora
            </a>
          </div>
        </motion.div>
      </nav>

      <main className="pt-16">
        {/* Hero Section */}
        <section id="hero" className="relative overflow-hidden pt-12 pb-20 lg:pt-24 lg:pb-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
              <div className="lg:col-span-7 text-center lg:text-left">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-accent/10 text-accent mb-6">
                    Lançamento 2025
                  </span>
                  <h1 className="text-4xl sm:text-5xl lg:text-7xl font-serif font-bold text-primary leading-tight mb-6">
                    De-Stress: <br />
                    <span className="text-accent italic">Hábitos simples</span> para cuidar da saúde mental.
                  </h1>
                  <p className="text-lg sm:text-xl text-primary/70 max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed">
                    Aprenda a prevenir o burnout e construir uma carreira gratificante sem abrir mão do seu bem-estar. O guia definitivo para profissionais com rotinas exigentes.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                    <a
                      href="#comprar"
                      className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-medium rounded-full shadow-lg text-white bg-primary hover:scale-105 transition-transform"
                    >
                      <ShoppingCart className="mr-2" size={20} />
                      Comprar Livro
                    </a>
                    <a
                      href="#o-livro"
                      className="inline-flex items-center justify-center px-8 py-4 border-2 border-primary/10 text-lg font-medium rounded-full text-primary hover:bg-primary/5 transition-colors"
                    >
                      Saiba Mais
                    </a>
                  </div>
                </motion.div>
              </div>
              
              <div className="lg:col-span-5 mt-16 lg:mt-0">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="relative mx-auto max-w-[320px] lg:max-w-none"
                >
                  <div className="relative z-10 aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl transform hover:rotate-2 transition-transform duration-500">
                    <img
                      src="https://picsum.photos/seed/book-cover/800/1067"
                      alt="Capa do Livro De-Stress"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-8 text-white">
                      <p className="font-serif text-2xl font-bold">DE-STRESS</p>
                      <p className="text-sm opacity-80">Ivete Meque</p>
                    </div>
                  </div>
                  {/* Decorative elements */}
                  <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent/20 rounded-full blur-2xl"></div>
                  <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Brazil Special Section */}
        <section id="brasil" className="py-24 bg-primary text-white overflow-hidden relative">
          {/* Animated Background Elements */}
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1],
              rotate: [0, 90, 0]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute -top-24 -right-24 w-96 h-96 border border-accent/20 rounded-full pointer-events-none"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.05, 0.1, 0.05],
              x: [0, 50, 0]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-48 -left-24 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl pointer-events-none"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="lg:grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={{
                  hidden: { opacity: 0, x: -30 },
                  visible: { 
                    opacity: 1, 
                    x: 0,
                    transition: { 
                      duration: 0.8,
                      staggerChildren: 0.15
                    }
                  }
                }}
                className="relative z-10"
              >
                <motion.h2 
                  variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                  className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold mb-8 leading-tight"
                >
                  Disponível agora no <br />
                  <span className="text-accent italic">Brasil</span>
                </motion.h2>
                
                <motion.p 
                  variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                  className="text-lg sm:text-xl text-white/80 mb-10 leading-relaxed max-w-xl"
                >
                  Atendendo a pedidos, o livro De-Stress agora pode ser adquirido diretamente no Brasil através da plataforma UICLAP. Garanta seu exemplar físico com entrega em todo o território nacional.
                </motion.p>
                
                <motion.div 
                  variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                  className="space-y-5 mb-12"
                >
                  {[
                    'Entrega rápida em todo o Brasil',
                    'Impressão de alta qualidade',
                    'Pagamento facilitado via cartão ou PIX',
                    'Apoie a literatura independente'
                  ].map((item, idx) => (
                    <motion.div 
                      key={item}
                      variants={{ 
                        hidden: { opacity: 0, x: -20 }, 
                        visible: { opacity: 1, x: 0 } 
                      }}
                      className="flex items-center group"
                    >
                      <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center mr-4 group-hover:bg-accent/20 transition-colors">
                        <CheckCircle2 className="text-accent" size={18} />
                      </div>
                      <span className="text-white/90 text-lg">{item}</span>
                    </motion.div>
                  ))}
                </motion.div>

                <motion.div
                  variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                >
                  <a
                    href={BRAZIL_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-12 py-5 bg-accent text-primary font-bold text-lg rounded-full hover:bg-white hover:text-primary transition-all shadow-[0_0_30px_rgba(212,163,115,0.3)] hover:shadow-[0_0_40px_rgba(255,255,255,0.4)] group"
                  >
                    <ShoppingCart className="mr-3 group-hover:scale-110 transition-transform" size={22} />
                    Comprar na UICLAP Brasil
                  </a>
                </motion.div>
              </motion.div>
              
              <div className="mt-16 lg:mt-0 relative">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, type: "spring", bounce: 0.4 }}
                  className="relative"
                >
                  {/* Floating Animation Wrapper */}
                  <motion.div
                    animate={{ y: [0, -20, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="relative z-10"
                  >
                    <div className="relative group">
                      <div className="absolute -inset-1 bg-gradient-to-r from-accent to-accent/50 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                      <img
                        src="https://picsum.photos/seed/brazil-reading/800/800"
                        alt="Lendo no Brasil"
                        className="relative rounded-2xl shadow-2xl object-cover w-full aspect-square max-w-lg mx-auto border border-white/10"
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Floating Badge */}
                      <motion.div 
                        animate={{ rotate: [0, 5, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -bottom-6 -right-6 bg-white text-primary p-6 rounded-2xl shadow-2xl border border-accent/20 hidden sm:block"
                      >
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                            <MapPin className="text-accent" size={20} />
                          </div>
                          <div>
                            <p className="text-xs uppercase tracking-widest font-bold opacity-50">Envio para</p>
                            <p className="font-serif font-bold text-lg">Todo o Brasil</p>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>

                  {/* Background Glow */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-accent/20 rounded-full blur-[120px] -z-10"></div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section id="o-livro" className="py-24 bg-bg-warm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary mb-6">
                O que você vai encontrar no livro?
              </h2>
              <p className="text-lg text-primary/70">
                Estratégias práticas e embasadas cientificamente para transformar sua relação com o trabalho e com você mesmo.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: 'Prevenção de Burnout',
                  desc: 'Identifique os sinais precoces de exaustão e aprenda técnicas para reverter o processo.',
                  icon: Heart
                },
                {
                  title: 'EPIs da Saúde Mental',
                  desc: 'Conheça o movimento pioneiro para a preservação da saúde integral no ambiente corporativo.',
                  icon: CheckCircle2
                },
                {
                  title: 'Hábitos Sustentáveis',
                  desc: 'Pequenas mudanças diárias que geram grandes resultados na sua longevidade e produtividade.',
                  icon: BookOpen
                },
                {
                  title: 'Carreira Gratificante',
                  desc: 'Como alcançar seus objetivos profissionais sem sacrificar sua vida pessoal e descanso.',
                  icon: Globe
                },
                {
                  title: 'Autocuidado Real',
                  desc: 'Desmistificando o autocuidado e transformando-o em uma ferramenta de sucesso.',
                  icon: Heart
                },
                {
                  title: 'Foco e Presença',
                  desc: 'Técnicas para manter a clareza mental mesmo em ambientes de alta pressão.',
                  icon: CheckCircle2
                }
              ].map((benefit, idx) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-8 bg-white rounded-2xl shadow-sm border border-primary/5 hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-6">
                    <benefit.icon size={24} />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-primary mb-3">{benefit.title}</h3>
                  <p className="text-primary/70 leading-relaxed">{benefit.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Author Section */}
        <section id="autora" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="https://picsum.photos/seed/ivete-meque/800/1000"
                    alt="Dra. Ivete Meque"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-accent p-6 rounded-2xl shadow-xl text-primary hidden sm:block">
                  <p className="font-serif font-bold text-xl">Dra. Ivete Meque</p>
                  <p className="text-sm opacity-80">Médica Epidemiologista</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary mb-6">
                  Conheça a Autora
                </h2>
                <div className="space-y-6 text-lg text-primary/70 leading-relaxed">
                  <p>
                    Sou Ivete Meque, Médica Epidemiologista e Pesquisadora, com vasta experiência no setor de saúde pública. Minha missão é ajudar profissionais a reconhecerem que o autocuidado não é um luxo — é uma necessidade vital.
                  </p>
                  <p>
                    Em 2023, fundei a LIBER, uma consultoria que colabora com organizações para promover o bem-estar no trabalho. Através do livro "De-Stress", compartilho estratégias práticas para prevenir o burnout e construir carreiras com propósito e saúde.
                  </p>
                  <p>
                    Acredito que o sucesso sem saúde não é sucesso. Minha abordagem une o rigor científico da epidemiologia com a sensibilidade necessária para lidar com os desafios humanos da atualidade.
                  </p>
                </div>
                <div className="mt-10 flex space-x-4">
                  <a href="https://www.instagram.com/ivete.meque/" className="p-3 bg-primary/5 rounded-full text-primary hover:bg-accent hover:text-white transition-all">
                    <Instagram size={20} />
                  </a>
                  <a href="https://www.linkedin.com/in/ivete-meque-a741763a/" className="p-3 bg-primary/5 rounded-full text-primary hover:bg-accent hover:text-white transition-all">
                    <Linkedin size={20} />
                  </a>
                  <a href="mailto:contato@ivetemeque.com" className="p-3 bg-primary/5 rounded-full text-primary hover:bg-accent hover:text-white transition-all">
                    <Mail size={20} />
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Purchase Section */}
        <section id="comprar" className="py-24 bg-bg-warm border-t border-primary/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary mb-4">
                Garanta o seu exemplar
              </h2>
              <p className="text-lg text-primary/70">
                Escolha a melhor opção de acordo com sua localização.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Brazil Card */}
              <motion.div
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-3xl shadow-sm border-2 border-accent flex flex-col items-center text-center relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 bg-accent text-primary text-[10px] font-bold px-3 py-1 rounded-bl-xl uppercase tracking-widest">
                  Recomendado para BR
                </div>
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center text-accent mb-6">
                  <MapPin size={32} />
                </div>
                <h3 className="text-2xl font-serif font-bold text-primary mb-2">Brasil</h3>
                <p className="text-primary/60 mb-8">Venda direta via UICLAP com entrega nacional.</p>
                <a
                  href={BRAZIL_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto w-full py-4 bg-accent text-primary font-bold rounded-full hover:bg-accent/90 transition-colors"
                >
                  Comprar na UICLAP
                </a>
              </motion.div>

              {/* International Card */}
              <motion.div
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-primary/5 flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center text-primary mb-6">
                  <Globe size={32} />
                </div>
                <h3 className="text-2xl font-serif font-bold text-primary mb-2">Internacional</h3>
                <p className="text-primary/60 mb-8">Disponível na Amazon para envios globais.</p>
                <a
                  href={AMAZON_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto w-full py-4 bg-primary text-white font-bold rounded-full hover:bg-primary/90 transition-colors"
                >
                  Comprar na Amazon
                </a>
              </motion.div>

              {/* Mozambique Card */}
              <motion.div
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-primary/5 flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center text-green-600 mb-6">
                  <Mail size={32} />
                </div>
                <h3 className="text-2xl font-serif font-bold text-primary mb-2">Moçambique</h3>
                <p className="text-primary/60 mb-8">Entre em contato via WhatsApp para adquirir localmente.</p>
                <a
                  href={MOZAMBIQUE_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto w-full py-4 bg-green-600 text-white font-bold rounded-full hover:bg-green-700 transition-colors"
                >
                  WhatsApp Moçambique
                </a>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Testimonial/Quote Section */}
        <section className="py-24 bg-primary text-white text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <span className="text-accent text-6xl font-serif">“</span>
              <p className="text-2xl sm:text-3xl lg:text-4xl font-serif italic mb-8 leading-snug">
                O sucesso sem saúde não é sucesso — e o autocuidado é a coragem transformada em hábito.
              </p>
              <div className="h-px w-20 bg-accent mx-auto mb-6"></div>
              <p className="text-accent font-bold tracking-widest uppercase text-sm">Ivete Meque</p>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white py-12 border-t border-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-8 md:mb-0">
              <span className="text-2xl font-serif font-bold text-primary">Ivete Meque</span>
              <p className="text-sm text-primary/50 mt-2">© 2025 Todos os direitos reservados.</p>
            </div>
            <div className="flex space-x-6">
              <a href="https://www.instagram.com/ivete.meque/" className="text-primary/60 hover:text-accent transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://www.linkedin.com/in/ivete-meque-a741763a/" className="text-primary/60 hover:text-accent transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="mailto:contato@ivetemeque.com" className="text-primary/60 hover:text-accent transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-primary/5 text-center">
            <p className="text-xs text-primary/40 uppercase tracking-widest">
              Saúde Mental • Longevidade • Bem-estar no Trabalho
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
