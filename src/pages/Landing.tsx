import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  BarChart3, 
  Shield, 
  Zap, 
  Globe, 
  PieChart,
  ArrowRight,
  Check,
  Star,
  Play
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

// Animated section wrapper
const AnimatedSection = ({ children, className = '', delay = 0 }: { 
  children: React.ReactNode; 
  className?: string;
  delay?: number;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Parallax wrapper
const ParallaxLayer = ({ children, speed = 0.5, className = '' }: {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, speed * 100]);
  
  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
};

const Landing = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const features = [
    {
      icon: BarChart3,
      title: 'Análise em Tempo Real',
      description: 'Acompanhe seus investimentos com dados atualizados a cada segundo.'
    },
    {
      icon: Shield,
      title: 'Segurança Total',
      description: 'Seus dados protegidos com criptografia de ponta a ponta.'
    },
    {
      icon: Zap,
      title: 'Alertas Instantâneos',
      description: 'Receba notificações quando suas ações atingirem o preço desejado.'
    },
    {
      icon: Globe,
      title: 'Mercados Globais',
      description: 'Acesse bolsas de valores de todo o mundo em um só lugar.'
    },
    {
      icon: PieChart,
      title: 'Diversificação',
      description: 'Visualize a composição do seu portfólio com gráficos interativos.'
    },
    {
      icon: TrendingUp,
      title: 'Performance',
      description: 'Acompanhe o desempenho histórico dos seus investimentos.'
    }
  ];

  const plans = [
    {
      name: 'Básico',
      price: 'Grátis',
      description: 'Perfeito para começar',
      features: [
        'Acesso a 5 ações',
        'Dados com delay de 15min',
        'Alertas básicos',
        'Suporte por email'
      ],
      popular: false
    },
    {
      name: 'Pro',
      price: 'R$ 29,90',
      period: '/mês',
      description: 'Para investidores sérios',
      features: [
        'Acesso ilimitado',
        'Dados em tempo real',
        'Alertas ilimitados',
        'Análises avançadas',
        'Suporte prioritário'
      ],
      popular: true
    },
    {
      name: 'Enterprise',
      price: 'R$ 99,90',
      period: '/mês',
      description: 'Para profissionais',
      features: [
        'Tudo do Pro',
        'API de dados',
        'Relatórios personalizados',
        'Gerente de conta',
        'SLA garantido'
      ],
      popular: false
    }
  ];

  const testimonials = [
    {
      name: 'Carlos Silva',
      role: 'Investidor Individual',
      content: 'MarketPulse revolucionou a forma como acompanho meus investimentos. Interface intuitiva e dados precisos.',
      rating: 5
    },
    {
      name: 'Ana Martins',
      role: 'Trader Profissional',
      content: 'A melhor plataforma que já usei. Os alertas em tempo real me ajudam a nunca perder uma oportunidade.',
      rating: 5
    },
    {
      name: 'Roberto Fernandes',
      role: 'Gestor de Fundos',
      content: 'Ferramenta essencial para quem leva investimentos a sério. Recomendo para todos os meus clientes.',
      rating: 5
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Navbar */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 bg-background/60 backdrop-blur-xl border-b border-border/50"
      >
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <motion.div 
            className="flex items-center gap-2"
            whileHover={{ scale: 1.02 }}
          >
            <div className="h-9 w-9 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/25">
              <TrendingUp className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold tracking-tight">MarketPulse</span>
          </motion.div>
          
          <div className="hidden md:flex items-center gap-8">
            {['Recursos', 'Preços', 'Depoimentos'].map((item, i) => (
              <motion.a 
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
                whileHover={{ y: -2 }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
              >
                {item}
              </motion.a>
            ))}
          </div>
          
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link to="/login">
              <Button variant="ghost" size="sm" className="text-sm">Entrar</Button>
            </Link>
            <Link to="/signup">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="sm" className="rounded-xl shadow-lg shadow-primary/25">Criar Conta</Button>
              </motion.div>
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section with Spline 3D Background */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Spline 3D Background */}
        <div className="absolute inset-0 z-0">
          <spline-viewer 
            url="https://prod.spline.design/T2GuGXq3F4-B0edU/scene.splinecode"
            style={{ width: '100%', height: '100%' }}
          />
          {/* Overlay gradient for readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
        </div>
        
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="container mx-auto px-4 relative z-10 pt-16"
        >
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-primary/15 text-primary px-5 py-2.5 rounded-full text-sm font-semibold backdrop-blur-sm border border-primary/20"
            >
              <Zap className="h-4 w-4" />
              Plataforma #1 de Investimentos no Brasil
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]"
            >
              Invista com{' '}
              <span className="text-primary relative inline-block">
                inteligência
                <motion.span 
                  className="absolute -bottom-2 left-0 right-0 h-1.5 bg-primary/40 rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                />
              </span>
              <br />
              e alcance seus objetivos
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              Acompanhe o mercado em tempo real, analise tendências e tome decisões 
              mais inteligentes com nossa plataforma completa.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            >
              <Link to="/signup">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" className="h-14 px-10 text-base rounded-2xl shadow-xl shadow-primary/30 font-semibold">
                    Começar Grátis
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </motion.div>
              </Link>
              <Link to="/dashboard">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button variant="outline" size="lg" className="h-14 px-10 text-base rounded-2xl backdrop-blur-sm bg-background/50 border-border/50 font-semibold">
                    <Play className="mr-2 h-5 w-5" />
                    Explorar sem conta
                  </Button>
                </motion.div>
              </Link>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap items-center justify-center gap-6 pt-8 text-sm text-muted-foreground"
            >
              {[
                'Sem cartão de crédito',
                '14 dias grátis',
                'Cancele quando quiser'
              ].map((text, i) => (
                <motion.div 
                  key={text}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <Check className="h-4 w-4 text-success" />
                  <span>{text}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
        
        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-1.5">
            <motion.div 
              className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50"
              animate={{ y: [0, 16, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30 relative">
        <ParallaxLayer speed={0.1} className="absolute inset-0 opacity-50">
          <div className="h-full w-full bg-gradient-to-r from-primary/5 to-secondary/5" />
        </ParallaxLayer>
        
        <div className="container mx-auto px-4 relative">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { value: '50K+', label: 'Usuários Ativos' },
              { value: 'R$ 2B+', label: 'Volume Monitorado' },
              { value: '99.9%', label: 'Uptime Garantido' },
              { value: '24/7', label: 'Suporte Disponível' }
            ].map((stat, index) => (
              <motion.div 
                key={index} 
                variants={itemVariants}
                className="text-center"
              >
                <motion.div 
                  className="text-3xl md:text-4xl font-bold text-primary"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", delay: index * 0.1 }}
                >
                  {stat.value}
                </motion.div>
                <div className="text-muted-foreground mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="recursos" className="py-20 lg:py-32 relative">
        <ParallaxLayer speed={-0.1} className="absolute top-0 right-0 opacity-10">
          <div className="h-80 w-80 rounded-full bg-primary blur-3xl" />
        </ParallaxLayer>
        
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Tudo que você precisa para investir melhor
            </h2>
            <p className="text-xl text-muted-foreground">
              Ferramentas poderosas para acompanhar, analisar e otimizar seus investimentos.
            </p>
          </AnimatedSection>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
              >
                <Card className="group hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 border border-border/50 bg-card/80 backdrop-blur-sm h-full rounded-2xl">
                  <CardContent className="p-8">
                    <motion.div 
                      className="h-14 w-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-primary group-hover:shadow-lg group-hover:shadow-primary/25 transition-all duration-300"
                      whileHover={{ rotate: 5, scale: 1.1 }}
                    >
                      <feature.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors" />
                    </motion.div>
                    <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="preços" className="py-20 lg:py-32 bg-muted/30 relative overflow-hidden">
        <ParallaxLayer speed={0.15} className="absolute bottom-0 left-0 opacity-10">
          <div className="h-96 w-96 rounded-full bg-secondary blur-3xl" />
        </ParallaxLayer>
        
        <div className="container mx-auto px-4 relative">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Planos para todos os perfis
            </h2>
            <p className="text-xl text-muted-foreground">
              Escolha o plano ideal para suas necessidades de investimento.
            </p>
          </AnimatedSection>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          >
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -12, transition: { duration: 0.2 } }}
                className={plan.popular ? 'md:-mt-4 md:mb-4' : ''}
              >
                <Card 
                  className={`relative overflow-hidden h-full ${
                    plan.popular 
                      ? 'border-primary shadow-xl shadow-primary/20' 
                      : 'border-0 bg-card/50'
                  }`}
                >
                  {plan.popular && (
                    <motion.div 
                      initial={{ x: 100 }}
                      animate={{ x: 0 }}
                      className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-bl-lg"
                    >
                      Mais Popular
                    </motion.div>
                  )}
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold">{plan.name}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>
                    <div className="mb-6">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      {plan.period && (
                        <span className="text-muted-foreground">{plan.period}</span>
                      )}
                    </div>
                    <ul className="space-y-3 mb-6">
                      {plan.features.map((feature, featureIndex) => (
                        <motion.li 
                          key={featureIndex} 
                          className="flex items-center gap-2"
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: featureIndex * 0.1 }}
                        >
                          <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                    <Link to="/signup">
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button 
                          className="w-full" 
                          variant={plan.popular ? 'default' : 'outline'}
                        >
                          Começar Agora
                        </Button>
                      </motion.div>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="depoimentos" className="py-20 lg:py-32 relative">
        <ParallaxLayer speed={-0.08} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5">
          <div className="h-[600px] w-[600px] rounded-full bg-primary blur-3xl" />
        </ParallaxLayer>
        
        <div className="container mx-auto px-4 relative">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              O que nossos usuários dizem
            </h2>
            <p className="text-xl text-muted-foreground">
              Milhares de investidores já confiam no MarketPulse.
            </p>
          </AnimatedSection>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              >
                <Card className="border-0 bg-card/50 h-full">
                  <CardContent className="p-6">
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1 }}
                        >
                          <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                        </motion.div>
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-4">"{testimonial.content}"</p>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-primary text-primary-foreground relative overflow-hidden">
        <ParallaxLayer speed={0.2} className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <div className="absolute top-10 left-10 h-40 w-40 rounded-full bg-white blur-3xl" />
            <div className="absolute bottom-10 right-10 h-60 w-60 rounded-full bg-white blur-3xl" />
          </div>
        </ParallaxLayer>
        
        <div className="container mx-auto px-4 text-center relative">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Pronto para começar a investir?
            </h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Junte-se a milhares de investidores que já estão usando o MarketPulse 
              para alcançar seus objetivos financeiros.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/signup">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    size="lg" 
                    variant="secondary" 
                    className="h-12 px-8 text-base"
                  >
                    Criar Conta Grátis
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </motion.div>
              </Link>
              <Link to="/dashboard">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="h-12 px-8 text-base bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                  >
                    <Play className="mr-2 h-5 w-5" />
                    Ver Demo
                  </Button>
                </motion.div>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8"
          >
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-primary-foreground" />
                </div>
                <span className="font-bold">MarketPulse</span>
              </div>
              <p className="text-sm text-muted-foreground">
                A plataforma completa para seus investimentos.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Produto</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#recursos" className="hover:text-foreground transition-colors">Recursos</a></li>
                <li><a href="#preços" className="hover:text-foreground transition-colors">Preços</a></li>
                <li><Link to="/login" className="hover:text-foreground transition-colors">Login</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Sobre</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Carreiras</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Privacidade</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Termos</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Cookies</a></li>
              </ul>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="border-t pt-8 text-center text-sm text-muted-foreground"
          >
            © 2024 MarketPulse. Todos os direitos reservados.
          </motion.div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
