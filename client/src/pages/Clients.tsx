import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";
import AnimatedCounter from "@/components/AnimatedCounter";

/**
 * Design Philosophy: Modern Minimalist Professional with Sophisticated Animations
 * - Success stories and achievements showcase
 * - Animated statistics counters
 * - Smooth entrance animations for sectors
 */

export default function Clients() {
  const successStories = [
    {
      title: "إعادة هيكلة ملف ضريبي لشركة تكنولوجيا",
      desc: "تمكنا من مساعدة شركة ناشئة في قطاع التكنولوجيا على إعادة هيكلة ملفها الضريبي بالكامل، مما أدى إلى توفير أكثر من 30% من العبء الضريبي السنوي وضمان الامتثال الكامل لقانون ضريبة الدخل المصري.",
    },
    {
      title: "تدقيق مالي شامل لشركة استثمارية",
      desc: "أجرينا تدقيقاً مالياً شاملاً لشركة استثمارية كبرى، وقدمنا تقارير دقيقة وفقاً للمعايير الدولية، مما ساعدهم على الحصول على تمويل إضافي من المستثمرين.",
    },
    {
      title: "استشارات ضريبية لشركة تجارية",
      desc: "قدمنا استشارات ضريبية متخصصة لشركة تجارية كبرى، مما ساعدهم على تقليل الالتزامات الضريبية بشكل قانوني وتحسين كفاءة عملياتهم المالية.",
    },
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-primary/5 to-white border-b border-gray-200 relative">
        <div className="container mx-auto px-4">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-primary mb-6 text-center"
          >
            عملاؤنا وإنجازاتنا
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-muted-foreground text-center max-w-3xl mx-auto"
          >
            قصص نجاح حقيقية وإحصائيات تعكس التزامنا بتقديم أفضل الخدمات
          </motion.p>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-primary mb-12 text-center"
          >
            قصص النجاح
          </motion.h2>
          <div className="grid grid-cols-1 gap-8">
            {successStories.map((story, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
              >
                <Card className="p-8 border border-gray-200 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <span className="text-2xl">⭐</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-primary mb-3">{story.title}</h3>
                      <p className="text-muted-foreground leading-relaxed text-lg">{story.desc}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Statistics */}
      <section className="py-16 bg-muted/30 border-b border-border">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <h2 className="text-4xl font-bold text-primary mb-12 text-center">
              إحصائيات إنجازنا
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ScrollReveal delay={0.1}>
              <Card className="p-8 border border-border text-center bg-card hover:shadow-xl transition-all duration-300">
                <div className="text-5xl font-bold text-primary mb-3">
                  <AnimatedCounter value={800} prefix="+" duration={2.5} id="clients-count" />
                </div>
                <p className="text-lg text-muted-foreground">عميل موثقين</p>
              </Card>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <Card className="p-8 border border-border text-center bg-card hover:shadow-xl transition-all duration-300">
                <div className="text-5xl font-bold text-primary mb-3">
                  <AnimatedCounter value={15} suffix="%" duration={2.5} id="clients-saving" />
                </div>
                <p className="text-lg text-muted-foreground">متوسط نسبة التوفير الضريبي للعملاء</p>
              </Card>
            </ScrollReveal>
            <ScrollReveal delay={0.5}>
              <Card className="p-8 border border-border text-center bg-card hover:shadow-xl transition-all duration-300">
                <div className="text-5xl font-bold text-primary mb-3">
                  <AnimatedCounter value={5000} suffix="+" duration={2.5} id="clients-hours" />
                </div>
                <p className="text-lg text-muted-foreground">عدد ساعات الاستشارات المقدمة سنويًا</p>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Client Sectors */}
      <section className="py-16 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-primary mb-12 text-center"
          >
            القطاعات التي نخدمها
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "التكنولوجيا والاتصالات",
              "التجارة والتوزيع",
              "الصناعة والتصنيع",
              "العقارات والإنشاءات",
              "السياحة والفنادق",
              "الرعاية الصحية",
              "التعليم والتدريب",
              "إقامة استثمارية للأجانب",
            ].map((sector, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <Card className="p-6 border border-gray-200 text-center hover:shadow-lg transition-all duration-300 h-full flex items-center justify-center">
                  <p className="text-lg font-semibold text-primary">{sector}</p>
                </Card>
              </motion.div>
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
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold mb-6"
          >
            هل تريد أن تكون قصة نجاحك التالية؟
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl mb-8 opacity-90 max-w-2xl mx-auto"
          >
            تواصل معنا اليوم واستفد من خبرتنا الواسعة في مساعدة الشركات على تحقيق أهدافها المالية والقانونية
          </motion.p>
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
