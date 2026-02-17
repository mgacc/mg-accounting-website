import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

/**
 * Design Philosophy: Modern Minimalist Professional with Sophisticated Animations
 * - About page with focus on legal accounting and auditing
 * - Smooth fade-in animations for text sections
 * - Staggered animations for value cards
 */

export default function About() {
  const values = [
    {
      title: "الدقة والالتزام",
      desc: "نلتزم بأعلى معايير الدقة في كل جانب من جوانب عملنا، لأن تفاصيل صغيرة قد تحدث فرقاً كبيراً.",
      icon: "✓",
    },
    {
      title: "الخبرة القانونية",
      desc: "فريقنا يتمتع بخبرة عميقة في القانون المصري والضرائب، مما يساعدنا على حل المشاكل بكفاءة.",
      icon: "⚖️",
      delay: 0.1
    },
    {
      title: "الشفافية والأمانة",
      desc: "نتعامل بشفافية تامة مع عملائنا، ونقدم لهم صورة واضحة عن وضعهم المالي والقانوني.",
      icon: "🤝",
      delay: 0.2
    },
    {
      title: "الحل السريع",
      desc: "نفهم أن الوقت مهم جداً، لذا نعمل بسرعة وكفاءة دون التضحية بجودة العمل.",
      icon: "⚡",
      delay: 0.3
    },
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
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
            من نحن
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600 text-center max-w-3xl mx-auto"
          >
            شركة متخصصة في المحاسبة القانونية والمراجعة القانونية لحل مشاكلك المالية والضريبية
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Introduction */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeInUp}
            >
              <Card className="p-8 border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                <h2 className="text-3xl font-bold text-primary mb-4">رحلتنا</h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                  MG للمحاسبة والمراجعة القانونية هي شركة متخصصة في تقديم الحلول المحاسبية والقانونية الشاملة للشركات والمؤسسات في مصر. 
                  نحن نفهم التحديات التي تواجهها الشركات في التعامل مع القوانين الضريبية والمحاسبية المعقدة في السوق المصري.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  بفضل خبرتنا الطويلة وفريقنا المتخصص، تمكنا من مساعدة المئات من الشركات على تجاوز تحدياتهم المالية والقانونية بنجاح.
                </p>
              </Card>
            </motion.div>

            {/* Our Mission */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeInUp}
            >
              <Card className="p-8 border border-gray-200 bg-primary/5 hover:shadow-lg transition-shadow duration-300">
                <h2 className="text-3xl font-bold text-primary mb-4">مهمتنا</h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  نحن هنا لنكون شريكك الموثوق في النمو المالي والقانوني. مهمتنا هي توفير خدمات محاسبية وقانونية عالية الجودة تساعدك على:
                </p>
                <ul className="list-disc list-inside mt-4 space-y-2 text-lg text-gray-700">
                  <li>فهم وضعك المالي بوضوح تام</li>
                  <li>الامتثال الكامل للقوانين الضريبية والمحاسبية المصرية</li>
                  <li>تقليل العبء الضريبي بشكل قانوني</li>
                  <li>حل المشاكل القانونية والضريبية بكفاءة</li>
                  <li>اتخاذ قرارات مالية صحيحة بناءً على بيانات دقيقة</li>
                </ul>
              </Card>
            </motion.div>

            {/* Our Vision */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeInUp}
            >
              <Card className="p-8 border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                <h2 className="text-3xl font-bold text-primary mb-4">رؤيتنا</h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  نطمح أن نكون الشركة الأولى المفضلة للشركات والمؤسسات في مصر للحصول على الخدمات المحاسبية والقانونية المتخصصة. 
                  نريد أن نكون معروفين بالدقة والالتزام والحل السريع للمشاكل المعقدة.
                </p>
              </Card>
            </motion.div>

            {/* Why Choose Us */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeInUp}
            >
              <Card className="p-8 border border-gray-200 bg-primary/5 hover:shadow-lg transition-shadow duration-300">
                <h2 className="text-3xl font-bold text-primary mb-4">لماذا تختارنا؟</h2>
                <ul className="space-y-3 text-lg text-gray-700">
                  {[
                    { title: "خبرة عملية", desc: "سنوات من العمل المباشر مع شركات متنوعة في مصر" },
                    { title: "فهم عميق للقانون المصري", desc: "نعرف كيفية التعامل مع الضرائب والقوانين المصرية" },
                    { title: "حل المشاكل", desc: "نتخصص في حل المشاكل الضريبية والقانونية المعقدة" },
                    { title: "فريق محترف", desc: "محاسبون وخبراء قانونيون معتمدون" },
                    { title: "تواصل واضح", desc: "نشرح لك كل شيء بطريقة سهلة وواضحة" }
                  ].map((item, idx) => (
                    <motion.li 
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <span className="text-primary font-bold">✓</span>
                      <span><strong>{item.title}:</strong> {item.desc}</span>
                    </motion.li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-primary mb-12 text-center"
          >
            قيمنا
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="p-6 border border-gray-200 bg-white h-full hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-2xl">
                        {value.icon}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-primary mb-2">{value.title}</h3>
                      <p className="text-gray-600">{value.desc}</p>
                    </div>
                  </div>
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
            هل أنت مستعد لحل مشاكلك المالية والقانونية؟
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl mb-8 opacity-90 max-w-2xl mx-auto"
          >
            دع فريق الخبراء لدينا يساعدك في تحقيق أهدافك المالية والامتثال الكامل للقانون
          </motion.p>
          <Link href="/contact">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button className="bg-white text-primary hover:bg-gray-100 px-10 py-6 text-lg rounded-lg font-semibold shadow-xl">
                تواصل معنا الآن
              </Button>
            </motion.div>
          </Link>
        </div>
      </section>
    </div>
  );
}
