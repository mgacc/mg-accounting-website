import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, MessageCircle, Clock } from "lucide-react";
import { motion } from "framer-motion";

/**
 * Design Philosophy: Modern Minimalist Professional with Sophisticated Animations
 * - Contact information with clear layout
 * - Floating card effects
 * - Smooth entrance animations
 */

export default function Contact() {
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
            className="text-5xl font-bold text-primary text-center mb-6"
          >
            تواصل معنا
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-muted-foreground text-center max-w-3xl mx-auto"
          >
            نحن هنا للإجابة على أسئلتك والمساعدة في احتياجاتك المحاسبية والقانونية
          </motion.p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Phone, title: "الهاتف", content: "01025811936", href: "tel:01025811936" },
              { icon: Mail, title: "البريد الإلكتروني", content: "MG.Acc.Group@gmail.com", href: "mailto:mg.acc.group@gmail.com" },
              { icon: MessageCircle, title: "واتساب", content: "01025811936", href: "https://wa.me/201025811936" },
              { icon: MapPin, title: "العنوان", content: "مدينة نصر", href: null }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <Card className="p-6 border border-gray-200 text-center hover:shadow-lg transition-all duration-300 h-full">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <item.icon className="text-primary" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-3">{item.title}</h3>
                  {item.href ? (
                    <a href={item.href} className="text-muted-foreground hover:text-primary transition text-lg font-semibold break-all">
                      {item.content}
                    </a>
                  ) : (
                    <p className="text-muted-foreground text-sm leading-relaxed font-semibold">
                      {item.content}
                    </p>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Address */}
      <section className="py-16 bg-muted/30 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <Card className="p-8 border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                <h2 className="text-3xl font-bold text-primary mb-6">العنوان المفصل</h2>
                <div className="space-y-4">
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    <strong>مدينة نصر – 3 مكرر مكرم عبيد الرئيسي</strong>
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    بالتقاطع مع شارع مصطفى النحاس
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    بجوار محجوب مباشرة
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    <strong>الدور السادس (عمارة صيدليات العزبي)</strong>
                  </p>
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <motion.a 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href="http://bit.ly/2WRhqjP" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-block bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition shadow-md"
                    >
                      فتح الموقع على الخريطة
                    </motion.a>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Business Hours */}
      <section className="py-16 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <Card className="p-8 border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Clock className="text-primary" size={28} />
                  </div>
                  <h2 className="text-3xl font-bold text-primary">مواعيد الاستشارات</h2>
                </div>
                <div className="space-y-6">
                  {/* Phone Consultations */}
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                  >
                    <h3 className="text-xl font-bold text-primary mb-3">الاستشارات الهاتفية</h3>
                    <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                      <p className="text-lg text-muted-foreground font-semibold mb-2">يوميًا من 10 صباحًا إلى 10 مساءً</p>
                      <p className="text-muted-foreground">(ماعدا يوم الجمعة)</p>
                    </div>
                  </motion.div>
                  
                  {/* Office Consultations */}
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                  >
                    <h3 className="text-xl font-bold text-primary mb-3">الاستشارات المكتبية</h3>
                    <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                      <p className="text-lg text-muted-foreground font-semibold">بالتنسيق المسبق فقط</p>
                    </div>
                  </motion.div>
                  
                  {/* Free Consultation Emphasis */}
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="bg-green-500/10 p-4 rounded-lg border-2 border-green-500/30"
                  >
                    <p className="text-lg font-bold text-green-700 mb-2">✓ جميع الاستشارات مجانية</p>
                    <p className="text-muted-foreground">نوفر استشارات مجانية وقيمة توفر إفادة حقيقية لعملائنا، مما يساعدهم على فهم احتياجاتهم المحاسبية والقانونية بشكل أفضل.</p>
                  </motion.div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-primary mb-8 text-center"
          >
            موقعنا على الخريطة
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full h-96 bg-muted rounded-lg overflow-hidden shadow-lg"
          >
            <iframe
              width="100%"
              height="100%"
              frameBorder="0"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3454.7912621234567!2d31.3426!3d30.0444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x145840d3e8f8c8a1%3A0x1234567890abcdef!2z2K_Yp9mE2YrYpyDYs9iq2KfZhNmK2Kc!5e0!3m2!1sar!2seg!4v1234567890"
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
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
            هل تحتاج إلى استشارة قانونية أو محاسبية؟
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl mb-8 opacity-90 max-w-2xl mx-auto"
          >
            تواصل معنا عبر الهاتف أو واتساب أو البريد الإلكتروني وسنكون في انتظارك
          </motion.p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:01025811936" className="inline-block">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-background text-primary hover:bg-muted px-10 py-6 text-lg rounded-lg font-semibold shadow-xl">
                  اتصل بنا الآن
                </Button>
              </motion.div>
            </a>
            <a href="https://wa.me/201025811936" target="_blank" rel="noopener noreferrer" className="inline-block">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-green-500 hover:bg-green-600 text-white px-10 py-6 text-lg rounded-lg font-semibold shadow-xl">
                  تواصل عبر واتساب
                </Button>
              </motion.div>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
