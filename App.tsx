import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart3, 
  Layers, 
  Zap, 
  ArrowRight, 
  Database, 
  LineChart, 
  Cpu, 
  CheckCircle2,
  TrendingUp,
  Activity,
  Network,
  X,
  ChevronRight
} from 'lucide-react';

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

const Section = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <section className={`py-24 px-4 md:px-12 max-w-7xl mx-auto ${className}`}>
    {children}
  </section>
);

// Project Data
const projects = [
  {
    id: 'pampero',
    client: 'Pampero',
    title: 'Optimización de Flujo de Pedidos',
    shortDesc: 'Proyecto integral para optimizar confección, personalización y entregas.',
    fullDesc: 'Desarrollamos un proyecto integral enfocado en optimizar el flujo de pedidos en todas sus variables. Consolidamos la información de los procesos y diseñamos automatizaciones que permiten detectar cuellos de botella y generar alertas de stock.',
    tags: ['Industria', 'Logística', 'Ventas'],
    stats: [
      { label: 'Dashboards', value: '+25' },
      { label: 'Automatizaciones', value: '+10' },
      { label: 'Alertas', value: '+10' }
    ],
    color: 'from-yellow-500/20 to-yellow-600/5'
  },
  {
    id: 'blue-star',
    client: 'Blue Star Group',
    title: 'Rental Management Solution',
    shortDesc: 'Solución para ordenar el negocio de alquileres en +2.500 sucursales.',
    fullDesc: 'Diseñamos "Rental Management" para ordenar el negocio de alquileres de dispensers de agua (Blues Water). La plataforma centraliza reclamos, visitas técnicas y parque de equipos, permitiendo saber siempre qué equipo está en cada sucursal.',
    tags: ['Retail', 'Operaciones', 'Field Service'],
    stats: [
      { label: 'Sucursales', value: '+2.5k' },
      { label: 'Trazabilidad', value: '100%' },
      { label: 'Errores', value: '-40%' }
    ],
    color: 'from-blue-500/20 to-blue-600/5'
  },
  {
    id: 'zecat',
    client: 'Zecat',
    title: 'Consolidación Post-Fusión',
    shortDesc: 'Unificación de sistemas y procesos tras la fusión Zecat/Difapro.',
    fullDesc: 'El desafío fue consolidar toda la información en una única base confiable tras la fusión. Implementamos el Framework Datapro Operational Excellence con un enfoque cross-company, abarcando Ventas, Finanzas, Supply Chain y Producción.',
    tags: ['Manufactura', 'Finanzas', 'Supply Chain'],
    stats: [
      { label: 'Dashboards', value: '+150' },
      { label: 'Automatizaciones', value: '+50' },
      { label: 'Alertas', value: '+60' }
    ],
    color: 'from-red-500/20 to-red-600/5'
  },
  {
    id: 'casiba',
    client: 'Casiba',
    title: 'Eficiencia Operacional Integral',
    shortDesc: 'Consolidación de información y automatización en todas las áreas.',
    fullDesc: 'Llevamos adelante un proyecto integral de eficiencia operacional. El desafío inicial fue unificar la gestión dispersa en múltiples sistemas y reportes, generando una única fuente confiable de información para todo el negocio.',
    tags: ['Servicios', 'Producción', 'Calidad'],
    stats: [
      { label: 'Dashboards', value: '+90' },
      { label: 'Procesos Auto', value: '+30' },
      { label: 'Alertas', value: '+23' }
    ],
    color: 'from-cyan-500/20 to-cyan-600/5'
  }
];

const frameworkPhases = [
  {
    id: 'foundation',
    num: "01",
    title: "Intelligence Foundation",
    desc: "Arquitectura y consolidación de datos.",
    fullDesc: "Construimos los cimientos de tu estrategia de datos. Integramos fuentes dispersas, aseguramos la calidad y gobernanza, y creamos una arquitectura escalable que sirve como única fuente de verdad para toda la organización.",
    features: [
      "Data Warehousing & Data Lakes",
      "ETL/ELT Pipelines",
      "Data Governance & Quality",
      "Cloud Architecture (Azure/GCP)"
    ],
    icon: Database,
    color: "from-violet-500/20 to-violet-600/5"
  },
  {
    id: 'mis',
    num: "02",
    title: "Management Intelligence System",
    desc: "Sistema de indicadores transversal.",
    fullDesc: "Transformamos datos en información accionable. Diseñamos sistemas de gestión que conectan la estrategia con la operación, permitiendo monitorear el desempeño en tiempo real y tomar decisiones basadas en evidencia.",
    features: [
      "Executive Dashboards",
      "KPI Definition & Tracking",
      "Real-time Reporting",
      "Self-service BI"
    ],
    icon: LineChart,
    color: "from-blue-500/20 to-blue-600/5"
  },
  {
    id: 'ai',
    num: "03",
    title: "AI Enablement Layer",
    desc: "Automatización, ML y LLM conectados a datos.",
    fullDesc: "Llevamos tu operación al siguiente nivel con Inteligencia Artificial. Implementamos modelos predictivos y agentes autónomos que optimizan procesos, anticipan tendencias y liberan el potencial humano de tareas repetitivas.",
    features: [
      "Machine Learning Models",
      "Process Automation (RPA)",
      "Generative AI Agents",
      "Predictive Analytics"
    ],
    icon: Zap,
    color: "from-purple-500/20 to-purple-600/5"
  }
];

const ContactForm = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState('submitting');
    setErrorMessage('');
    
    const formData = new FormData(e.currentTarget);
    
    try {
      const response = await fetch('/contact.php', {
        method: 'POST',
        body: formData,
      });
      
      if (response.ok) {
        setFormState('success');
        (e.target as HTMLFormElement).reset();
      } else {
        const text = await response.text();
        setErrorMessage(text || 'Hubo un error al enviar el mensaje.');
        setFormState('error');
      }
    } catch (error) {
      setErrorMessage('Error de conexión. Por favor intenta nuevamente.');
      setFormState('error');
    }
  };

  if (formState === 'success') {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-8 h-8 text-green-500" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">¡Mensaje Enviado!</h3>
        <p className="text-zinc-400 mb-8">Gracias por contactarnos. Te responderemos a la brevedad.</p>
        <button 
          onClick={() => setFormState('idle')}
          className="text-violet-400 hover:text-violet-300 font-medium"
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium text-zinc-400">Nombre</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            required
            disabled={formState === 'submitting'}
            className="w-full bg-zinc-900/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-violet-500 transition-colors disabled:opacity-50"
            placeholder="Tu nombre"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-zinc-400">Email</label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            required
            disabled={formState === 'submitting'}
            className="w-full bg-zinc-900/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-violet-500 transition-colors disabled:opacity-50"
            placeholder="tu@email.com"
          />
        </div>
      </div>
      
      <div className="space-y-2">
        <label htmlFor="message" className="text-sm font-medium text-zinc-400">Mensaje</label>
        <textarea 
          id="message" 
          name="message" 
          required
          rows={4}
          disabled={formState === 'submitting'}
          className="w-full bg-zinc-900/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-violet-500 transition-colors resize-none disabled:opacity-50"
          placeholder="¿En qué podemos ayudarte?"
        />
      </div>

      {formState === 'error' && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
          {errorMessage}
        </div>
      )}

      <div className="flex justify-end">
        <button 
          type="submit"
          disabled={formState === 'submitting'}
          className="bg-violet-600 hover:bg-violet-700 text-white font-medium py-3 px-8 rounded-lg transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {formState === 'submitting' ? 'Enviando...' : 'Enviar Mensaje'}
          {!formState === 'submitting' && <ArrowRight className="w-4 h-4" />}
        </button>
      </div>
    </form>
  );
};

export default function App() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [selectedPhase, setSelectedPhase] = useState<typeof frameworkPhases[0] | null>(null);

  return (
    <div className="min-h-screen bg-[#09090b] text-white selection:bg-violet-500/30">
      
      {/* 1. PORTADA */}
      <header className="relative h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.08)_0%,transparent_70%)]" />
        
        {/* Animated Data Flow Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
          <div className="flex justify-between w-full h-full max-w-7xl mx-auto px-4 md:px-12">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="w-px h-full bg-white/5 relative">
                <motion.div
                  animate={{ y: ["-100%", "1000%"] }}
                  transition={{ 
                    duration: Math.random() * 10 + 10, 
                    repeat: Infinity, 
                    ease: "linear",
                    delay: Math.random() * 10 
                  }}
                  className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-transparent via-violet-500 to-transparent opacity-50"
                />
              </div>
            ))}
          </div>
          {/* Connecting Nodes */}
          {Array.from({ length: 15 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-violet-500 rounded-full"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ 
                opacity: [0, 0.5, 0], 
                scale: [0, 1.5, 0],
                x: Math.random() * 100 + "vw",
                y: Math.random() * 100 + "vh"
              }}
              transition={{ 
                duration: Math.random() * 3 + 2, 
                repeat: Infinity, 
                delay: Math.random() * 5 
              }}
            />
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10"
        >
          {/* Badge Removed as requested */}
          
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">DATA</span>
            <span className="text-violet-500">PRO</span>
          </h1>
          <p className="text-xl md:text-2xl text-zinc-400 font-light tracking-wide mb-8 max-w-2xl mx-auto">
            Intelligence Operating Model for Growing Companies
          </p>
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-violet-500/50 to-transparent mx-auto mb-8" />
          <p className="text-lg text-zinc-500 max-w-xl mx-auto leading-relaxed">
            Redefinimos como operan las empresas en la era de la IA.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-600 text-xs uppercase tracking-widest"
        >
          <span>Scroll to explore</span>
          <div className="w-px h-12 bg-gradient-to-b from-violet-500/50 to-transparent" />
        </motion.div>
      </header>

      {/* 2. EL PROBLEMA */}
      <Section className="border-t border-white/5">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight mb-8">
              En un entorno redefinido por los datos y la IA, el <span className="text-violet-400">modelo operativo</span> se convierte en la <span className="text-violet-400">ventaja competitiva</span>.
            </h2>
            <p className="text-xl text-zinc-400 font-light border-l-2 border-violet-500/50 pl-6 py-2">
              La fricción comienza cuando el modelo no evoluciona.
            </p>
          </FadeIn>
          
          <div className="space-y-6">
            {[
              "Datos dispersos en múltiples sistemas.",
              "Indicadores inconsistentes entre áreas.",
              "Reportes, tareas y procesos manuales.",
              "Decisiones basadas en información tardía.",
              "Falta de una cultura orientada a datos y ejecución estructurada.",
              "Dificultad para integrar automatización y AI con impacto real."
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.1} className="flex items-start gap-4 group">
                <div className="mt-1 w-1.5 h-1.5 rounded-full bg-zinc-700 group-hover:bg-violet-400 transition-colors" />
                <p className="text-lg text-zinc-300 group-hover:text-white transition-colors">{item}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </Section>

      {/* 3. QUÉ ES DATAPRO */}
      <div className="bg-zinc-900/30 border-y border-white/5 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-full bg-violet-500/5 blur-[100px] pointer-events-none" />
        <Section className="relative">
          <FadeIn className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-sm font-mono text-violet-400 uppercase tracking-widest mb-6">¿Qué es Datapro?</h2>
            
            {/* Refined Typography */}
            <p className="text-3xl md:text-5xl font-semibold tracking-tight leading-tight mb-6 text-white">
              Datapro es una firma de <span className="text-violet-400">Inteligencia Empresarial</span>.
            </p>
            <p className="text-xl md:text-2xl font-light text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              Construimos una capa transversal de inteligencia que conecta toda la empresa.
            </p>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Activity, title: "Visibilidad", desc: "Visión integral y en tiempo real de la compañía." },
              { icon: TrendingUp, title: "Eficiencia", desc: "Procesos automatizados y medibles." },
              { icon: BarChart3, title: "Decisión", desc: "Indicadores alineados con la estrategia." },
              { icon: Cpu, title: "AI Readiness", desc: "La operación preparada para escalar IA." }
            ].map((card, i) => (
              <FadeIn key={i} delay={i * 0.1} className="bg-white/5 p-8 rounded-2xl border border-white/5 hover:bg-white/10 hover:border-violet-500/20 transition-all group">
                <div className="w-12 h-12 rounded-lg bg-zinc-900 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-white/5 group-hover:border-violet-500/30">
                  <card.icon className="w-6 h-6 text-violet-400" />
                </div>
                <h3 className="text-lg font-semibold mb-3 group-hover:text-violet-200 transition-colors">{card.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{card.desc}</p>
              </FadeIn>
            ))}
          </div>
          
          {/* Removed "Acá no hablás de Power BI..." text */}
        </Section>
      </div>





      {/* 5. NUESTRO FRAMEWORK */}
      <div className="bg-zinc-900/30 border-y border-white/5">
        <Section>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <h2 className="text-4xl font-bold mb-6">Enterprise Intelligence <span className="text-violet-400">Framework</span></h2>
              <p className="text-zinc-400 text-lg mb-8">
                Un enfoque estructurado para transformar datos en ventaja competitiva.
              </p>
              <div className="space-y-8">
                {frameworkPhases.map((item, i) => (
                  <motion.div 
                    key={i} 
                    className="flex gap-6 group cursor-pointer"
                    onClick={() => setSelectedPhase(item)}
                    whileHover={{ x: 10 }}
                  >
                    <div className="font-mono text-violet-500 text-sm pt-1">{item.num}</div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2 group-hover:text-violet-300 transition-colors flex items-center gap-3">
                        {item.title}
                        <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-violet-400" />
                      </h3>
                      <p className="text-zinc-400">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2} className="relative w-full min-h-[500px] lg:h-full bg-gradient-to-br from-violet-500/5 to-transparent rounded-3xl border border-white/5 p-2 md:p-8 flex items-center justify-center overflow-hidden">
              {/* Background Grid */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#8b5cf610_1px,transparent_1px),linear-gradient(to_bottom,#8b5cf610_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-30" />

              <div className="relative z-10 w-full max-w-[320px] md:max-w-md flex flex-col gap-6">
                
                {/* Top: Dashboard Representation */}
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8 }}
                  className="bg-[#09090b] border border-white/10 rounded-xl p-4 shadow-2xl relative overflow-hidden"
                >
                    <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-2">
                        <div className="flex gap-2">
                            <div className="w-2 h-2 rounded-full bg-red-500/50" />
                            <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                            <div className="w-2 h-2 rounded-full bg-green-500/50" />
                        </div>
                        <div className="text-[10px] font-mono text-zinc-500">LIVE MONITOR</div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <div className="h-20 bg-violet-500/10 rounded-lg relative overflow-hidden">
                                {/* Mock Bar Chart */}
                                <div className="absolute bottom-0 left-2 right-2 flex items-end justify-between h-12 gap-1">
                                    <motion.div animate={{ height: ["40%", "70%", "50%"] }} transition={{ duration: 2, repeat: Infinity }} className="w-full bg-violet-500/50 rounded-t-sm" />
                                    <motion.div animate={{ height: ["60%", "30%", "80%"] }} transition={{ duration: 3, repeat: Infinity }} className="w-full bg-violet-500/30 rounded-t-sm" />
                                    <motion.div animate={{ height: ["30%", "80%", "40%"] }} transition={{ duration: 2.5, repeat: Infinity }} className="w-full bg-violet-500/70 rounded-t-sm" />
                                </div>
                            </div>
                            <div className="h-2 w-1/2 bg-zinc-800 rounded-full" />
                            <div className="h-2 w-3/4 bg-zinc-800 rounded-full" />
                        </div>
                        <div className="space-y-2">
                             <div className="h-20 bg-blue-500/10 rounded-lg relative overflow-hidden flex items-center justify-center">
                                {/* Mock Pie/Donut */}
                                <div className="w-12 h-12 rounded-full border-4 border-blue-500/30 border-t-blue-500 animate-spin" style={{ animationDuration: '3s' }} />
                             </div>
                             <div className="h-2 w-2/3 bg-zinc-800 rounded-full" />
                        </div>
                    </div>
                </motion.div>

                {/* Middle: Data Flow Pipes */}
                <div className="h-24 relative flex justify-center">
                    {/* Vertical Line */}
                    <div className="w-px h-full bg-gradient-to-b from-white/10 via-violet-500/50 to-white/10 absolute left-1/2 -translate-x-1/2"></div>
                    
                    {/* Moving Data Packets */}
                    <motion.div 
                        animate={{ y: [0, 96], opacity: [0, 1, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-violet-400 rounded-full shadow-[0_0_10px_rgba(139,92,246,0.8)]"
                    />
                    <motion.div 
                        animate={{ y: [0, 96], opacity: [0, 1, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 1 }}
                        className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-blue-400 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.8)]"
                    />
                </div>

                {/* Bottom: AI Node */}
                <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="bg-[#09090b] border border-violet-500/30 rounded-xl p-6 shadow-[0_0_30px_rgba(139,92,246,0.1)] relative overflow-hidden flex items-center gap-4"
                >
                    <div className="absolute inset-0 bg-violet-500/5 animate-pulse" />
                    
                    <div className="relative z-10 w-12 h-12 rounded-lg bg-violet-500/10 border border-violet-500/50 flex items-center justify-center">
                        <Cpu className="w-6 h-6 text-violet-400" />
                    </div>
                    
                    <div className="relative z-10 flex-1">
                        <div className="flex items-center justify-between mb-1">
                            <h4 className="text-sm font-bold text-white">AI Processing</h4>
                            <span className="text-[10px] text-violet-400 font-mono animate-pulse">ACTIVE</span>
                        </div>
                        <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                            <motion.div 
                                animate={{ x: ["-100%", "100%"] }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                                className="h-full w-1/2 bg-gradient-to-r from-transparent via-violet-500 to-transparent"
                            />
                        </div>
                        <div className="mt-2 flex gap-1">
                            <span className="text-[10px] text-zinc-500 bg-white/5 px-1.5 py-0.5 rounded">ML Models</span>
                            <span className="text-[10px] text-zinc-500 bg-white/5 px-1.5 py-0.5 rounded">Predictive</span>
                        </div>
                    </div>
                </motion.div>

              </div>
            </FadeIn>
          </div>
        </Section>
      </div>

      {/* 6. DATAPRO TEAM (Replaced "El Camino a la Inteligencia") */}
      <Section className="bg-zinc-900/30 border-y border-white/5">
        <FadeIn className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Datapro <span className="text-violet-400">Team</span></h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
            Combinamos profundidad técnica con visión de negocio. Expertos que entienden de código y rentabilidad.
          </p>
        </FadeIn>

        <div className="max-w-4xl mx-auto">
            {/* Roles Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-8 mb-16 justify-items-center">
              {[
                "Data Engineers",
                "Business Analysts",
                "Cloud Architects",
                "AI Specialists",
                "Project Managers",
                "Strategy Consultants"
              ].map((role, i) => (
                <div key={i} className="flex items-center gap-3 w-full max-w-[200px]">
                  <div className="w-1.5 h-1.5 rounded-full bg-violet-500 shrink-0" />
                  <span className="text-zinc-300 text-sm font-medium">{role}</span>
                </div>
              ))}
            </div>

            {/* Certifications - Smaller, Horizontal */}
            <div className="border-t border-white/5 pt-12">
                <p className="text-center text-xs font-mono uppercase tracking-widest text-zinc-500 mb-8">Certificaciones Oficiales</p>
                <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16">
                    <FadeIn delay={0.1} className="flex items-center gap-4 opacity-80 hover:opacity-100 transition-opacity">
                        <div className="bg-white p-2 rounded-md">
                            <img 
                            src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" 
                            alt="Microsoft" 
                            className="h-5 w-auto" 
                            referrerPolicy="no-referrer"
                            />
                        </div>
                        <div className="text-left">
                            <div className="text-sm font-bold text-white">Microsoft</div>
                            <div className="text-[10px] text-violet-400 uppercase tracking-wider">Certified Partner</div>
                        </div>
                    </FadeIn>

                    <div className="w-px h-8 bg-white/10 hidden md:block" />

                    <FadeIn delay={0.2} className="flex items-center gap-4 opacity-80 hover:opacity-100 transition-opacity">
                        <div className="bg-white p-2 rounded-md">
                            <img 
                            src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" 
                            alt="Google" 
                            className="h-5 w-auto" 
                            referrerPolicy="no-referrer"
                            />
                        </div>
                        <div className="text-left">
                            <div className="text-sm font-bold text-white">Google</div>
                            <div className="text-[10px] text-violet-400 uppercase tracking-wider">Certified Partner</div>
                        </div>
                    </FadeIn>
                </div>
            </div>
        </div>
      </Section>

      {/* 7. DATA PROJECTS (New Section) */}
      <Section>
        <FadeIn className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Data <span className="text-violet-400">Projects</span></h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Casos de éxito donde transformamos la operación con datos.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <FadeIn key={project.id} delay={i * 0.1}>
              <motion.div 
                className="group relative bg-[#121214] border border-white/10 rounded-2xl overflow-hidden cursor-pointer hover:border-violet-500/30 transition-colors"
                onClick={() => setSelectedProject(project)}
                whileHover={{ y: -5 }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div className="font-mono text-xs text-violet-400 uppercase tracking-widest border border-violet-500/20 px-2 py-1 rounded">
                      {project.client}
                    </div>
                    <ArrowRight className="w-5 h-5 text-zinc-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-violet-200 transition-colors">{project.title}</h3>
                  <p className="text-zinc-400 leading-relaxed mb-6">{project.shortDesc}</p>
                  <div className="flex gap-2 flex-wrap">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs text-zinc-500 bg-white/5 px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* 8. IMPACTO EN EL NEGOCIO */}
      <div className="bg-white text-black py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8">
                Resultados<br />Típicos
              </h2>
              <p className="text-xl text-zinc-600 max-w-md">
                El impacto real de operar con una capa de inteligencia estructurada.
              </p>
            </FadeIn>

            <div className="space-y-8">
              <div className="grid grid-cols-3 gap-2 md:gap-4 mb-8">
                 <div className="text-center p-2 md:p-4 bg-violet-50 rounded-xl">
                    <div className="text-xl md:text-3xl font-bold text-violet-600 mb-1">+30%</div>
                    <div className="text-[10px] md:text-xs font-medium text-violet-900 uppercase tracking-wide">Eficiencia</div>
                 </div>
                 <div className="text-center p-2 md:p-4 bg-violet-50 rounded-xl">
                    <div className="text-xl md:text-3xl font-bold text-violet-600 mb-1">100%</div>
                    <div className="text-[10px] md:text-xs font-medium text-violet-900 uppercase tracking-wide">Trazabilidad</div>
                 </div>
                 <div className="text-center p-2 md:p-4 bg-violet-50 rounded-xl">
                    <div className="text-xl md:text-3xl font-bold text-violet-600 mb-1">x3</div>
                    <div className="text-[10px] md:text-xs font-medium text-violet-900 uppercase tracking-wide">Velocidad</div>
                 </div>
              </div>

              {[
                "Reducción significativa de carga manual.",
                "Consolidación de indicadores en toda la compañía.",
                "Mayor velocidad de decisión.",
                "Escalabilidad sin aumentar estructura.",
                "Base preparada para AI."
              ].map((result, i) => (
                <FadeIn key={i} delay={i * 0.1} className="flex items-center gap-4 border-b border-black/5 pb-4 last:border-0">
                  <CheckCircle2 className="w-5 h-5 text-violet-600 shrink-0" />
                  <span className="text-lg font-medium text-zinc-800">{result}</span>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              layoutId={selectedProject.id}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-3xl bg-[#18181b] border border-white/10 rounded-3xl overflow-hidden shadow-2xl z-10"
            >
              <div className={`h-2 w-full bg-gradient-to-r ${selectedProject.color}`} />
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="p-8 md:p-12">
                <div className="font-mono text-sm text-violet-400 uppercase tracking-widest mb-2">
                  {selectedProject.client}
                </div>
                <h3 className="text-3xl md:text-4xl font-bold mb-6">{selectedProject.title}</h3>
                <p className="text-lg text-zinc-300 leading-relaxed mb-8">
                  {selectedProject.fullDesc}
                </p>
                
                <div className="grid grid-cols-3 gap-2 md:gap-4 mb-8">
                  {selectedProject.stats.map((stat, i) => (
                    <div key={i} className="bg-white/5 p-2 md:p-4 rounded-xl border border-white/5 text-center flex flex-col justify-center h-full">
                      <div className="text-lg md:text-3xl font-bold text-white mb-1">{stat.value}</div>
                      <div className="text-[9px] md:text-xs text-zinc-500 uppercase tracking-wide leading-tight break-words">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end">
                  <button 
                    onClick={() => setSelectedProject(null)}
                    className="text-sm font-medium text-zinc-400 hover:text-white transition-colors flex items-center gap-2"
                  >
                    Cerrar <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Framework Phase Modal */}
      <AnimatePresence>
        {selectedPhase && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPhase(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-[#18181b] border border-white/10 rounded-3xl overflow-hidden shadow-2xl z-10"
            >
              <div className={`h-2 w-full bg-gradient-to-r ${selectedPhase.color}`} />
              <button 
                onClick={() => setSelectedPhase(null)}
                className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="p-8 md:p-12">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center border border-violet-500/20">
                    <selectedPhase.icon className="w-6 h-6 text-violet-400" />
                  </div>
                  <div>
                    <div className="font-mono text-sm text-violet-400 uppercase tracking-widest">
                      Fase {selectedPhase.num}
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold">{selectedPhase.title}</h3>
                  </div>
                </div>

                <p className="text-lg text-zinc-300 leading-relaxed mb-8">
                  {selectedPhase.fullDesc}
                </p>
                
                <div className="bg-white/5 rounded-2xl p-6 border border-white/5">
                  <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Capacidades Clave</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {selectedPhase.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-3 text-zinc-400">
                        <CheckCircle2 className="w-4 h-4 text-violet-500 shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end mt-8">
                  <button 
                    onClick={() => setSelectedPhase(null)}
                    className="text-sm font-medium text-zinc-400 hover:text-white transition-colors flex items-center gap-2"
                  >
                    Cerrar <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 9. CONTACTO */}
      <Section className="border-t border-white/5">
        <FadeIn className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Hablemos</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              ¿Listo para transformar tu operación? Escríbenos.
            </p>
          </div>

          <div className="bg-[#121214] border border-white/10 rounded-2xl p-8 md:p-12">
            <ContactForm />
          </div>
        </FadeIn>
      </Section>

      {/* FOOTER */}
      <footer className="py-12 px-6 border-t border-white/10 text-center text-zinc-500 text-sm bg-[#09090b]">
        <div className="flex items-center justify-center gap-2 mb-4">
          <img src="/logo.svg" alt="Datapro" className="h-8 w-auto opacity-80" />
        </div>
        <p>&copy; {new Date().getFullYear()} Datapro. Enterprise Intelligence.</p>
      </footer>

    </div>
  );
}
