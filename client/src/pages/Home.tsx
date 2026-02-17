import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";
import AnimatedCounter from "@/components/AnimatedCounter";
import { useEffect } from "react";

/**
 * Design Philosophy: Modern Minimalist Professional with Sophisticated Animations
 * - Hero section with smooth fade-in animations
 * - Floating effect for service cards
 * - Elegant transitions for all interactive elements
 * - Content-only entry animations for smooth navigation
 */

export default function Home() {
  useEffect(() => {
    document.title = "MG للمحاسبة والمراجعة - شريكك الموثوق للنمو المالي في مصر";
  }, []);
  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const cardHover = {
    rest: { y: 0, boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)" },
    hover: { 
      y: -10, 
      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
      transition: { duration: 0.3 }
    }
  };

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-primary/5 to-white border-b border-gray-200 relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <ScrollReveal direction="right">
                <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6 leading-tight">
                  شريكك الموثوق للنمو المالي في مصر
                </h1>
              </ScrollReveal>
              <ScrollReveal direction="right" delay={0.2}>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  MG للمحاسبة والمراجعة القانونية توفر حلولاً محاسبية وقانونية شاملة لمساعدتك على تحقيق أهدافك المالية والامتثال الكامل للقانون المصري.
                </p>
              </ScrollReveal>
              <ScrollReveal direction="up" delay={0.4}>
                <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/services">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg rounded-lg font-semibold w-full sm:w-auto shadow-lg shadow-primary/20">
                      اكتشف خدماتنا
                    </Button>
                  </motion.div>
                </Link>
                <Link href="/contact">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg rounded-lg font-semibold w-full sm:w-auto shadow-lg shadow-primary/20">
                      احصل على استشارة
                    </Button>
                  </motion.div>
                </Link>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Image */}
            <ScrollReveal direction="left" delay={0.2} className="hidden md:block relative">
              <div className="absolute inset-0 bg-primary/10 rounded-lg transform translate-x-4 translate-y-4 -z-10"></div>
              <img 
                src="/hero-accounting.jpg" 
                alt="فريق العمل" 
                className="w-full rounded-lg shadow-2xl"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-muted/30 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ScrollReveal delay={0.1}>
              <Card className="p-8 border border-border text-center bg-card hover:shadow-xl transition-all duration-300">
                <div className="text-5xl font-bold text-primary mb-3">
                  <AnimatedCounter value={800} prefix="+" duration={1} id="home-clients" />
                </div>
                <p className="text-lg text-muted-foreground">عميل يثقون بنا</p>
              </Card>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <Card className="p-8 border border-border text-center bg-card hover:shadow-xl transition-all duration-300">
                <div className="text-5xl font-bold text-primary mb-3">
                  <AnimatedCounter value={10} prefix="+" duration={5} id="home-years" />
                </div>
                <p className="text-lg text-muted-foreground">سنوات من الخبرة</p>
              </Card>
            </ScrollReveal>
            <ScrollReveal delay={0.5}>
              <Card className="p-8 border border-border text-center bg-card hover:shadow-xl transition-all duration-300">
                <div className="text-5xl font-bold text-primary mb-3">
                  <AnimatedCounter value={5000} suffix="+" duration={2} id="home-hours" />
                </div>
                <p className="text-lg text-muted-foreground">ساعة استشارات سنوياً</p>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <h2 className="text-4xl font-bold text-primary mb-12 text-center">
              خدماتنا الرئيسية
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "تأسيس الشركات",
                desc: "مساعدة شاملة في تأسيس شركتك بجميع أشكالها القانونية",
                icon: "🏢",
              },
              {
                title: "المحاسبة القانونية",
                desc: "إدارة محاسبية دقيقة وفقاً للمعايير المصرية والدولية",
                icon: "📊",
              },
              {
                title: "المراجعة والتدقيق",
                desc: "تدقيق مالي مستقل وشامل لضمان دقة القوائم المالية",
                icon: "✓",
              },
              {
                title: "الخدمات الضريبية",
                desc: "إقرارات ضريبية دقيقة وحل المشاكل الضريبية",
                icon: "💼",
              },
              {
                title: "الاستشارات المالية",
                desc: "استشارات متخصصة في التخطيط المالي وإدارة المخاطر",
                icon: "💡",
              },
              {
                title: "الفاتورة الإلكترونية",
                desc: "تطبيق نظام الفاتورة الإلكترونية وفقاً لمتطلبات مصلحة الضرائب",
                icon: "📱",
              },
            ].map((service, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <motion.div 
                  initial="rest"
                  whileHover="hover"
                  animate="rest"
                  className="h-full"
                >
                  <motion.div variants={cardHover} className="h-full">
                    <Card className="p-6 border border-border h-full bg-card relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-2 h-full bg-primary transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top"></div>
                      <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">{service.icon}</div>
                      <h3 className="text-xl font-bold text-primary mb-3">{service.title}</h3>
                      <p className="text-muted-foreground">{service.desc}</p>
                    </Card>
                  </motion.div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={0.2} className="text-center mt-12">
            <Link href="/services">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-primary hover:bg-primary/90 text-white px-10 py-6 text-lg rounded-lg font-semibold shadow-lg shadow-primary/20">
                  عرض جميع الخدمات
                </Button>
              </motion.div>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-muted/30 border-b border-border">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <h2 className="text-4xl font-bold text-primary mb-12 text-center">
              لماذا تختارنا؟
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { icon: "🎯", title: "خبرة عملية", desc: "أكثر من 10 سنوات من العمل المباشر مع شركات متنوعة في مصر" },
              { icon: "⚖️", title: "فهم عميق للقانون", desc: "متخصصون في القانون المصري والضرائب والمحاسبة القانونية" },
              { icon: "👥", title: "فريق محترف", desc: "محاسبون وخبراء قانونيون معتمدون ومتخصصون" },
              { icon: "💡", title: "حلول مخصصة", desc: "نقدم حلولاً مخصصة تناسب احتياجات عملك الفريدة" }
            ].map((item, idx) => (
              <ScrollReveal 
                key={idx}
                direction={idx % 2 === 0 ? "left" : "right"}
                delay={idx * 0.1}
                className="flex gap-4 group"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <span className="text-2xl">{item.icon}</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white relative overflow-hidden">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"
        ></motion.div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <ScrollReveal>
            <h2 className="text-4xl font-bold mb-6">
              هل تريد بدء رحلتك معنا؟
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              تواصل معنا اليوم واحصل على استشارة مجانية من فريق الخبراء لدينا
            </p>
          </ScrollReveal>
          <Link href="/contact">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button className="bg-background text-primary hover:bg-muted px-10 py-6 text-lg rounded-lg font-semibold shadow-xl">
                احصل على استشارة مجانية
              </Button>
            </motion.div>
          </Link>
        </div>
      </section>
    </div>
  );
}
