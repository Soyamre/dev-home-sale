'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  ArrowRight, 
  Zap, 
  Shield, 
  TrendingUp, 
  CheckCircle2,
  Code2,
  Rocket,
  Users,
  Mail,
  Phone,
  Calendar,
  ChevronRight,
  ExternalLink,
  Timer,
  Gauge,
  Cpu
} from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function LandingPage() {
  const [scrollY, setScrollY] = useState(0);
  const { scrollYProgress } = useScroll();
  const headerOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);
  const translateY = useTransform(scrollYProgress, [0, 0.2], [0, -50]);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    project: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', project: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }
  };

  const projects = [
    {
      name: "Soy Amre - Personal Platform",
      benefit: "Convertido en Marca Personal: Plataforma a medida que triplicó la forma de crear blogs gracias a un editor intuitivo y UX enfocado en su creadora.",
      tech: "React / Next.js",
      link: "#",
      metrics: { speed: "98", performance: "A+" }
    },
    {
      name: "AccelPrompt - Specialized Prompt Generator",
      benefit: "Micro-SaaS Rentable: Desarrollado para reducir la fricción en el uso de IA. Un nicho claro, un producto tangible y funcional que genera prompts eficientes.",
      tech: "React / Node.js",
      link: "#",
      metrics: { speed: "99", performance: "A+" }
    },
    {
      name: "Tecno Emprender - Marketing Agency",
      benefit: "Estatus y Crecimiento: Impulso de marca con estrategias de IA integradas en WordPress para un crecimiento sostenido y un alto estatus empresarial.",
      tech: "WordPress / SEO",
      link: "#",
      metrics: { speed: "95", performance: "A" }
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section */}
      <motion.header 
        style={{ opacity: headerOpacity, y: translateY }}
        className="relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 opacity-95" />
        <div className="absolute inset-0 bg-grid-white/10 bg-[size:50px_50px]" />
        
        <div className="relative container mx-auto px-6 py-24 lg:py-32">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <Badge className="mb-6 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 text-sm font-semibold">
              <Zap className="w-4 h-4 mr-2" />
              Desarrollo Web de Alto Rendimiento
            </Badge>
            
            <div className="mb-8 flex justify-center">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="relative"
              >
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 p-1">
                  <div className="w-full h-full rounded-full bg-white p-1">
                    <img 
                      src="/avatar.jpg" 
                      alt="Jawuil Pineda"
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 bg-green-500 rounded-full p-2">
                  <CheckCircle2 className="w-6 h-6 text-white" />
                </div>
              </motion.div>
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Jawuil Pineda
              <span className="block text-3xl lg:text-4xl mt-4 text-orange-400">
                El Arquitecto de la Conversión
              </span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-slate-300 mb-8 leading-relaxed">
              Desarrollo Web de Alto Rendimiento (React/Astro) para Marcas que Quieren Liderar
            </p>
            
            <p className="text-lg text-slate-400 mb-12 max-w-3xl mx-auto">
              ¿Cansado de proyectos web que se ven bien pero no cargan? Dejemos de construir webs que solo existen; 
              creemos activos digitales rápidos y funcionales.
            </p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Button 
                size="lg" 
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 text-lg font-semibold group"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Transforma tu Proyecto Ahora
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                className="border-white text-white hover:bg-white hover:text-slate-900 px-8 py-4 text-lg font-semibold"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Ver Proyectos Recientes
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>

            <div className="mt-12 flex justify-center gap-8 text-slate-400">
              <div className="flex items-center gap-2">
                <Timer className="w-5 h-5 text-orange-400" />
                <span className="font-semibold">+95 Page Speed</span>
              </div>
              <div className="flex items-center gap-2">
                <Gauge className="w-5 h-5 text-orange-400" />
                <span className="font-semibold">Alto Rendimiento</span>
              </div>
              <div className="flex items-center gap-2">
                <Cpu className="w-5 h-5 text-orange-400" />
                <span className="font-semibold">React/Astro</span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.header>

      {/* Problem Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <Badge className="mb-4 bg-red-100 text-red-700 hover:bg-red-200">
              <Shield className="w-4 h-4 mr-2" />
              El Problema Real
            </Badge>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              ¿Por qué mis proyectos no son solo código?
            </h2>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            <Card className="border-l-4 border-red-500 bg-red-50">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="bg-red-100 rounded-full p-3">
                    <Shield className="w-6 h-6 text-red-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">
                      El 95% de las empresas invierte en sitios web que son un pozo sin fondo
                    </h3>
                    <p className="text-lg text-slate-700 leading-relaxed">
                      Lentos, difíciles de actualizar y que ignoran al usuario. Esto no es un problema de diseño, 
                      es una barrera de rendimiento que cuesta dinero.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="mt-12 p-8 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border border-green-200"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-green-500 rounded-full p-3">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">
                  Mi Solución, Tu Ventaja:
                </h3>
              </div>
              <p className="text-lg text-slate-700 leading-relaxed">
                Yo desarrollo para crear experiencias rápidas, eficientes y que no frustren a tus usuarios con una carga lenta. 
                Construyo soluciones con React, Astro y Node.js para asegurar que el rendimiento sea un activo, no una barrera. 
                <span className="font-bold text-green-700"> Tu web se convierte en una herramienta de crecimiento.</span>
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-slate-50">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <Badge className="mb-4 bg-blue-100 text-blue-700 hover:bg-blue-200">
              <Rocket className="w-4 h-4 mr-2" />
              Resultados Comprobados
            </Badge>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              🤝 Resultados, no promesas
            </h2>
            <p className="text-xl text-slate-600">
              He convertido ideas en plataformas rentables para emprendedores y empresas. 
              Esto es lo que significa trabajar con un desarrollador enfocado en el crecimiento:
            </p>
          </motion.div>

          <div className="max-w-6xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-900 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left">Proyecto</th>
                      <th className="px-6 py-4 text-left">Enfoque de Venta (Beneficio)</th>
                      <th className="px-6 py-4 text-left">Tecnología clave</th>
                      <th className="px-6 py-4 text-left">Métricas</th>
                    </tr>
                  </thead>
                  <tbody>
                    {projects.map((project, index) => (
                      <motion.tr
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="border-b border-slate-200 hover:bg-slate-50 transition-colors"
                      >
                        <td className="px-6 py-6">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg flex items-center justify-center">
                              <Code2 className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <h3 className="font-bold text-slate-900">{project.name}</h3>
                              <a 
                                href={project.link}
                                className="text-orange-600 hover:text-orange-700 text-sm flex items-center gap-1"
                              >
                                Ver proyecto <ExternalLink className="w-3 h-3" />
                              </a>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-6">
                          <p className="text-slate-700 leading-relaxed max-w-md">
                            {project.benefit}
                          </p>
                        </td>
                        <td className="px-6 py-6">
                          <Badge variant="secondary" className="bg-slate-100">
                            {project.tech}
                          </Badge>
                        </td>
                        <td className="px-6 py-6">
                          <div className="flex gap-2">
                            <Badge className="bg-green-100 text-green-700">
                              Speed: {project.metrics.speed}%
                            </Badge>
                            <Badge className="bg-blue-100 text-blue-700">
                              {project.metrics.performance}
                            </Badge>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <Badge className="mb-4 bg-purple-100 text-purple-700 hover:bg-purple-200">
              <Users className="w-4 h-4 mr-2" />
              Mi Filosofía
            </Badge>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              🧠 Mi Filosofía: Una línea de código a la vez
            </h2>
            <p className="text-xl text-slate-600">
              Mis proyectos se centran en:
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="w-8 h-8" />,
                title: "Velocidad & Eficiencia",
                description: "Usar frameworks modernos (Astro, React) para garantizar que nunca pierdas un cliente por una carga lenta.",
                color: "from-yellow-400 to-orange-500"
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "Propiedad y Control",
                description: "Desarrollar en plataformas flexibles (Node.js, Supabase) para que tú domines tu activo digital y no dependas de mí.",
                color: "from-blue-400 to-indigo-500"
              },
              {
                icon: <Rocket className="w-8 h-8" />,
                title: "Adaptabilidad",
                description: "Soluciones modulares y limpias que crecen a la par de tu negocio (Micro-SaaS, Bots interactivos, etc.).",
                color: "from-green-400 to-emerald-500"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-0 shadow-lg">
                  <CardHeader>
                    <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center text-white mb-4`}>
                      {item.icon}
                    </div>
                    <CardTitle className="text-xl font-bold text-slate-900">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <Badge className="mb-6 bg-orange-500 hover:bg-orange-600 text-white">
              <Calendar className="w-4 h-4 mr-2" />
              Última Oportunidad
            </Badge>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Tu Proyecto de Alto Impacto Empieza Aquí
            </h2>
            
            <p className="text-xl text-slate-300 mb-12 leading-relaxed">
              Dejo de lado los proyectos "para un ratito" y los clientes que pagan solo porque se vea bonita tu web. 
              Mi agenda se llena rápido porque mi trabajo funciona.
            </p>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8">
              <p className="text-lg text-slate-200 mb-6">
                Si buscas un desarrollador que invierta su <span className="font-bold text-orange-400">know-how</span> de background técnico en tu proyecto, 
                es el momento de mover ficha.
              </p>
              
              <h3 className="text-2xl font-bold text-white mb-8">
                Reserva una Consulta Gratuita de 15 Minutos
              </h3>
              
              <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
                <div>
                  <Label htmlFor="name" className="text-white">Nombre</Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                    className="bg-white/20 border-white/30 text-white placeholder-white/60"
                    placeholder="Tu nombre"
                  />
                </div>
                
                <div>
                  <Label htmlFor="email" className="text-white">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                    className="bg-white/20 border-white/30 text-white placeholder-white/60"
                    placeholder="tu@email.com"
                  />
                </div>
                
                <div>
                  <Label htmlFor="project" className="text-white">¿Qué proyecto tienes en mente?</Label>
                  <Textarea
                    id="project"
                    value={formData.project}
                    onChange={(e) => setFormData({...formData, project: e.target.value})}
                    required
                    className="bg-white/20 border-white/30 text-white placeholder-white/60 min-h-[100px]"
                    placeholder="Describe brevemente tu proyecto..."
                  />
                </div>
                
                <Button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 text-lg font-semibold"
                >
                  {isSubmitting ? 'Enviando...' : 'Reservar Consulta Gratuita'}
                  <Calendar className="ml-2 w-5 h-5" />
                </Button>
              </form>
              
              {submitStatus === 'success' && (
                <Alert className="mt-4 bg-green-500/20 border-green-500 text-green-100">
                  <CheckCircle2 className="w-4 h-4" />
                  <AlertDescription>
                    ¡Mensaje enviado con éxito! Me pondré en contacto contigo pronto.
                  </AlertDescription>
                </Alert>
              )}
              
              {submitStatus === 'error' && (
                <Alert className="mt-4 bg-red-500/20 border-red-500 text-red-100">
                  <AlertDescription>
                    Hubo un error al enviar tu mensaje. Por favor, inténtalo de nuevo.
                  </AlertDescription>
                </Alert>
              )}
            </div>
            
            <div className="bg-orange-500/10 border-l-4 border-orange-500 p-6 rounded-r-lg">
              <p className="text-slate-200 italic leading-relaxed">
                <strong>P.D.</strong> Si no veo el potencial de tu idea, te lo diré con honestidad. 
                Sin compromisos. No pierdas tu tiempo ni el mío.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <h3 className="text-2xl font-bold text-white mb-2">Jawuil Pineda</h3>
              <p className="text-slate-400">El Arquitecto de la Conversión</p>
            </div>
            
            <div className="flex gap-6">
              <a href="mailto:contacto@jawuil.com" className="flex items-center gap-2 hover:text-orange-400 transition-colors">
                <Mail className="w-5 h-5" />
                contacto@jawuil.com
              </a>
              <a href="tel:+1234567890" className="flex items-center gap-2 hover:text-orange-400 transition-colors">
                <Phone className="w-5 h-5" />
                +1 234 567 890
              </a>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-slate-800 text-center">
            <p>&copy; 2024 Jawuil Pineda. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}