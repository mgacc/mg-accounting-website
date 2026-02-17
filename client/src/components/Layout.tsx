import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import FloatingWhatsApp from "./FloatingWhatsApp";




/**
 * Design Philosophy: Modern Minimalist Professional with Sophisticated Animations
 * - Animated Header with smooth transitions
 * - Animated Footer with stagger effects
 * - Mobile menu animations
 * - Instant page navigation (Apple-style) with content-only animations
 */

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  const navItems = [
    { href: "/", label: "الرئيسية" },
    { href: "/about", label: "من نحن" },
    { href: "/services", label: "الخدمات" },
    { href: "/clients", label: "عملاؤنا" },
    { href: "/contact", label: "تواصل معنا" },
  ];

  const isActive = (href: string) => location === href;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0, 0, 0.2, 1] }}
        className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-border shadow-sm"
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/">
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-3 cursor-pointer"
              >
                <div className="w-14 h-14 bg-background rounded-full border-2 border-primary flex items-center justify-center flex-shrink-0 overflow-hidden shadow-md">
                  <img 
                    src="/mg-logo.jpg" 
                    alt="MG للمحاسبة والمراجعة" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="hidden sm:block">
                  <div className="text-lg font-bold text-primary">MG</div>
                  <div className="text-xs text-gray-600">المحاسبة والمراجعة</div>
                </div>
              </motion.a>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  <motion.a
                    whileHover={{ y: -2 }}
                    className={`transition-colors relative ${
                      isActive(item.href)
                        ? "text-primary font-semibold"
                        : "text-gray-600 hover:text-primary"
                    }`}
                  >
                    {item.label}
                    {isActive(item.href) && (
                      <motion.div
                        layoutId="underline"
                        className="absolute left-0 right-0 -bottom-1 h-0.5 bg-primary"
                      />
                    )}
                  </motion.a>
                </Link>
              ))}
            </nav>

             {/* CTA Button */}
            <Link href="/contact">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="hidden sm:inline-block bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg font-semibold shadow-md">
                  احصل على استشارة
                </Button>
              </motion.div>
            </Link>



            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="md:hidden text-primary"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>

          {/* Mobile Navigation */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.nav
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="md:hidden pb-4 space-y-2 overflow-hidden"
              >
                {navItems.map((item) => (
                  <Link key={item.href} href={item.href}>
                    <motion.a
                      whileTap={{ scale: 0.98 }}
                      className={`block px-4 py-2 rounded-lg transition-colors ${
                        isActive(item.href)
                          ? "bg-primary/10 text-primary font-semibold"
                          : "text-muted-foreground hover:bg-muted"
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </motion.a>
                  </Link>
                ))}
                <Link href="/contact">
                  <motion.div whileTap={{ scale: 0.98 }}>
                    <Button className="w-full bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg font-semibold mt-4 shadow-md">
                      احصل على استشارة
                    </Button>
                  </motion.div>
                </Link>

              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="flex-1">
        {/* Removed AnimatePresence and motion.div wrapper to eliminate page transition conflicts */}
        {children}
      </main>

      <FloatingWhatsApp />
      {/* Footer */}
      <footer className="bg-primary text-white overflow-hidden">
        <div className="container mx-auto px-4 py-16">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8"
          >
            {/* Company Info */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-white rounded-full border-2 border-white flex items-center justify-center flex-shrink-0 overflow-hidden">
                  <img 
                    src="/mg-logo.jpg" 
                    alt="MG للمحاسبة والمراجعة" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="text-sm font-bold">MG</div>
                  <div className="text-xs opacity-80">المحاسبة</div>
                </div>
              </div>
              <p className="text-white/80">
                شريكك الموثوق للنمو المالي والقانوني في مصر
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-bold text-lg mb-4">روابط سريعة</h3>
              <ul className="space-y-2">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href}>
                      <motion.a 
                        whileHover={{ x: -5 }}
                        className="text-white/80 hover:text-white transition inline-block"
                      >
                        {item.label}
                      </motion.a>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-bold text-lg mb-4">الخدمات</h3>
              <ul className="space-y-2 text-white/80">
                <motion.li whileHover={{ x: -5 }} className="cursor-default">المحاسبة القانونية</motion.li>
                <motion.li whileHover={{ x: -5 }} className="cursor-default">المراجعة والتدقيق</motion.li>
                <motion.li whileHover={{ x: -5 }} className="cursor-default">الخدمات الضريبية</motion.li>
                <motion.li whileHover={{ x: -5 }} className="cursor-default">تأسيس الشركات</motion.li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-bold text-lg mb-4">تواصل معنا</h3>
              <ul className="space-y-2 text-white/80">
                <li>
                  <motion.a 
                    whileHover={{ x: -5, color: "#fff" }}
                    href="tel:01025811936" 
                    className="transition inline-block"
                  >
                    01025811936
                  </motion.a>
                </li>
                <li>
                  <motion.a 
                    whileHover={{ x: -5, color: "#fff" }}
                    href="mailto:mg.acc.group@gmail.com" 
                    className="transition inline-block"
                  >
                    MG.Acc.Group@gmail.com
                  </motion.a>
                </li>
                <li>
                  <motion.a 
                    whileHover={{ x: -5, color: "#fff" }}
                    href="https://wa.me/201025811936" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="transition inline-block"
                  >
                    واتساب
                  </motion.a>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="border-t border-white/20 pt-8"
          >
            <div className="flex justify-center gap-6 mb-8">
              {/* Facebook */}
              <div className="relative group">
                <motion.a
                  href="https://www.facebook.com/share/1DdVqnzxbe/"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 5, backgroundColor: "rgba(255,255,255,0.3)" }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center transition"
                  aria-label="فيسبوك"
                >
                  <span className="font-bold text-xl">f</span>
                </motion.a>
                <span className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-white text-primary text-xs font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg">
                  تابعنا على فيسبوك
                </span>
              </div>

              {/* Call */}
              <div className="relative group">
                <motion.a
                  href="tel:01025811936"
                  whileHover={{ scale: 1.2, rotate: 5, backgroundColor: "rgba(255,255,255,0.3)" }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center transition"
                  aria-label="اتصال"
                >
                  <span className="text-xl">📞</span>
                </motion.a>
                <span className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-white text-primary text-xs font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg">
                  اتصل بنا الآن
                </span>
              </div>

              {/* WhatsApp */}
              <div className="relative group">
                <motion.a
                  href="https://wa.me/201025811936"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 5, backgroundColor: "rgba(255,255,255,0.3)" }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center transition"
                  aria-label="واتساب"
                >
                  <svg 
                    viewBox="0 0 24 24" 
                    width="20" 
                    height="20" 
                    fill="white"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </motion.a>
                <span className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-white text-primary text-xs font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg">
                  تواصل عبر واتساب
                </span>
              </div>
            </div>

            {/* Copyright */}
            <div className="text-center text-white/60 text-sm">
              <p>© 2024 MG للمحاسبة والمراجعة القانونية. جميع الحقوق محفوظة.</p>
            </div>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
