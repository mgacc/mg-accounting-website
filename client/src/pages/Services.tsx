import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

/**
 * Design Philosophy: Modern Minimalist Professional with Sophisticated Animations
 * - Organized service listings with clear hierarchy
 * - Floating card effects on hover
 * - Staggered entrance animations
 */

export default function Services() {
  const accountingServices = [
    {
      title: "تأسيس الشركات",
      desc: "مساعدة شاملة في تأسيس الشركات بجميع أشكالها القانونية مع توفير الاستشارات اللازمة.",
    },
    {
      title: "سجل تجاري",
      desc: "الحصول على السجل التجاري وتجديده وفقاً للقوانين المصرية الحالية.",
    },
    {
      title: "بطاقة ضريبية",
      desc: "استخراج البطاقة الضريبية والتسجيل لدى مصلحة الضرائب المصرية.",
    },
    {
      title: "عقد تأسيس",
      desc: "صياغة وإعداد عقود التأسيس القانونية للشركات بجميع أشكالها.",
    },
    {
      title: "ملف شركة كامل",
      desc: "إعداد ملف شركة متكامل يتضمن جميع الوثائق والتصاريح المطلوبة.",
    },
    {
      title: "المحاسبة العامة",
      desc: "تسجيل وتحليل وتصنيف المعاملات المالية اليومية بدقة واحترافية.",
    },
    {
      title: "المراجعة والتدقيق المالي القانوني",
      desc: "فحص مستقل ومنهجي للقوائم المالية وفقاً للمعايير المحاسبية المصرية والدولية.",
    },
    {
      title: "التيسيرات الضريبية",
      desc: "الاستفادة من التيسيرات الضريبية المتاحة للشركات بموجب القانون المصري.",
    },
    {
      title: "إعداد الميزانيات والقوائم المالية",
      desc: "إعداد ميزانية عمومية وقائمة دخل وقائمة تدفقات نقدية وفقاً للمعايير المحاسبية.",
    },
    {
      title: "الاستشارات المالية القانونية",
      desc: "تقديم استشارات متخصصة في التخطيط المالي وهيكلة رأس المال وإدارة المخاطر.",
    },
    {
      title: "تأسيس شركات في السعودية",
      desc: "خدمات متخصصة لتأسيس الشركات في المملكة العربية السعودية.",
    },
    {
      title: "تأسيس شركات في الإمارات",
      desc: "خدمات متخصصة لتأسيس الشركات في دولة الإمارات العربية المتحدة.",
    },
    {
      title: "الإقامة الاستثمارية",
      desc: "الحصول على الإقامة الاستثمارية في مصر والخارج مع توفير الاستشارات القانونية والمحاسبية اللازمة للمستثمرين الأجانب والمصريين.",
    },
  ];

  const taxServices = [
    {
      title: "الإقرارات الضريبية",
      desc: "إعداد وتقديم جميع أنواع الإقرارات الضريبية بدقة وفي المواعيد المحددة.",
    },
    {
      title: "القيمة المضافة",
      desc: "المساعدة في التسجيل الضريبي لضريبة القيمة المضافة وإعداد الإقرارات الشهرية.",
    },
    {
      title: "الفاتورة الإلكترونية",
      desc: "تطبيق نظام الفاتورة الإلكترونية وفقاً لمتطلبات مصلحة الضرائب المصرية.",
    },
    {
      title: "الاشتراك في نظام التيسيرات الضريبية",
      desc: "المساعدة في الاشتراك والالتزام بنظام التيسيرات الضريبية للشركات الصغيرة والمتوسطة.",
    },
    {
      title: "الفحص الضريبي",
      desc: "إدارة عملية الفحص الضريبي بالكامل والرد على استفسارات مصلحة الضرائب.",
    },
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-primary/5 to-white border-b border-gray-200 relative">
        <div className="container mx-auto px-4">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-primary mb-6 text-center"
          >
            خدماتنا
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600 text-center max-w-3xl mx-auto"
          >
            نقدم مجموعة شاملة من الخدمات المحاسبية والقانونية المتخصصة لتلبية جميع احتياجات عملك
          </motion.p>
        </div>
      </section>

      {/* Accounting Services */}
      <section className="py-16 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-primary mb-12 text-center"
          >
            خدمات المحاسبة والمراجعة القانونية
          </motion.h2>
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {accountingServices.map((service, idx) => (
              <motion.div 
                key={idx} 
                variants={fadeInUp}
                whileHover={{ y: -5 }}
              >
                <Card className="p-6 border border-gray-200 hover:shadow-lg transition-all duration-300 h-full">
                  <h3 className="text-xl font-bold text-primary mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.desc}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Tax Services */}
      <section className="py-16 bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-primary mb-12 text-center"
          >
            خدمات الضرائب المصرية
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-12"
          >
            نحن متخصصون في ضمان الامتثال الضريبي الكامل لشركتك في مصر، مع الاستفادة القصوى من المزايا القانونية المتاحة.
          </motion.p>
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {taxServices.map((service, idx) => (
              <motion.div 
                key={idx} 
                variants={fadeInUp}
                whileHover={{ y: -5 }}
              >
                <Card className="p-6 border border-gray-200 bg-white hover:shadow-lg transition-all duration-300 h-full">
                  <h3 className="text-xl font-bold text-primary mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.desc}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Our Services */}
      <section className="py-16 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-primary mb-12 text-center"
          >
            لماذا خدماتنا مختلفة؟
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "🎯", title: "متخصصة في السوق المصري", desc: "فهم عميق بالقوانين والتشريعات المصرية وكيفية تطبيقها بشكل عملي" },
              { icon: "👥", title: "فريق خبير ومتخصص", desc: "محاسبون وخبراء قانونيون معتمدون مع سنوات من الخبرة العملية" },
              { icon: "💡", title: "حلول مخصصة", desc: "نقدم حلولاً مخصصة تناسب احتياجات عملك الفريدة وأهدافك" }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="text-center"
              >
                <motion.div 
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <span className="text-3xl">{item.icon}</span>
                </motion.div>
                <h3 className="text-xl font-bold text-primary mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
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
            هل تريد معرفة أي من خدماتنا مناسبة لك؟
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl mb-8 opacity-90 max-w-2xl mx-auto"
          >
            تواصل معنا اليوم واحصل على استشارة مجانية من فريق الخبراء لدينا
          </motion.p>
          <Link href="/contact">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button className="bg-white text-primary hover:bg-gray-100 px-10 py-6 text-lg rounded-lg font-semibold shadow-xl">
                احصل على استشارة مجانية
              </Button>
            </motion.div>
          </Link>
        </div>
      </section>
    </div>
  );
}
