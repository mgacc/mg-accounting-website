import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

/**
 * Design Philosophy: Modern Minimalist Professional
 * - Team showcase with professional presentation
 * - Focus on expertise and credentials
 */

export default function Team() {
  const teamMembers = [
    {
      role: "الشريك المؤسس",
      name: "أ. أحمد محمود",
      bio: "خبرة 20 عامًا في المراجعة الدولية والضرائب، متخصص في هيكلة الشركات والامتثال القانوني في مصر.",
      icon: "👨‍💼",
    },
    {
      role: "مدير المراجعة",
      name: "أ. سارة علي",
      bio: "قائدة فريق المراجعة، متخصصة في معايير التقارير المالية الدولية (IFRS) والمراجعة الداخلية.",
      icon: "👩‍💼",
    },
    {
      role: "محاسب أول",
      name: "أ. محمد حسام",
      bio: "مسؤول عن الإشراف على مسك الدفاتر وإعداد القوائم المالية للشركات الكبرى والمتوسطة.",
      icon: "👨‍💻",
    },
    {
      role: "محلل مالي",
      name: "م. خالد ناصر",
      bio: "متخصص في التحليل المالي وتقييم الأداء، وتقديم دراسات الجدوى الاقتصادية.",
      icon: "📊",
    },
    {
      role: "استشاري ضرائب",
      name: "أ. فاطمة الزهراء",
      bio: "خبيرة في جميع أنواع الضرائب المصرية، وتمثيل العملاء أمام مصلحة الضرائب.",
      icon: "💼",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-b from-primary/5 to-white border-b border-gray-200">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-bold text-primary mb-6 text-center">فريق العمل</h1>
          <p className="text-xl text-muted-foreground text-center max-w-3xl mx-auto">
            نخبة من الخبراء الماليين والمحاسبين القانونيين المتخصصين في خدمة عملائنا
          </p>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-16 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, idx) => (
              <Card key={idx} className="p-8 border border-gray-200 hover:shadow-lg transition-all duration-300 text-center">
                <div className="text-6xl mb-4">{member.icon}</div>
                <h3 className="text-2xl font-bold text-primary mb-2">{member.name}</h3>
                <p className="text-sm font-semibold text-muted-foreground mb-4">{member.role}</p>
                <p className="text-muted-foreground leading-relaxed">{member.bio}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Values */}
      <section className="py-16 bg-muted/30 border-b border-border">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">ما يميز فريقنا</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🎓</span>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary mb-2">مؤهلات عالية</h3>
                <p className="text-muted-foreground">جميع أعضاء الفريق حاصلون على شهادات محاسبية وضريبية معتمدة دولياً</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">⏱️</span>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary mb-2">خبرة عملية</h3>
                <p className="text-muted-foreground">سنوات عديدة من العمل المباشر مع شركات متنوعة في مصر</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🔍</span>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary mb-2">الدقة والاهتمام بالتفاصيل</h3>
                <p className="text-muted-foreground">التركيز الشديد على الدقة في كل جانب من جوانب عملنا</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🤝</span>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary mb-2">التعاون والتواصل</h3>
                <p className="text-muted-foreground">العمل بروح الفريق والتواصل الفعال مع العملاء</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">📚</span>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary mb-2">التطور المستمر</h3>
                <p className="text-muted-foreground">التعليم المستمر ومتابعة أحدث التطورات في المجال</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🎯</span>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary mb-2">التركيز على النتائج</h3>
                <p className="text-muted-foreground">الالتزام بتحقيق أفضل النتائج لعملائنا</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 border-b border-gray-200">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-primary mb-6">تريد أن تعمل مع فريقنا؟</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            دع فريق الخبراء لدينا يساعدك في تحقيق أهدافك المالية والامتثال الكامل للقانون
          </p>
          <Link href="/contact">
            <Button className="bg-primary hover:bg-primary/90 text-white px-10 py-6 text-lg rounded-lg font-semibold">
              تواصل معنا الآن
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
