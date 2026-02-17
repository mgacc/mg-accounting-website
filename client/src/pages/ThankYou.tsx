import { motion } from "framer-motion";
import { CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function ThankYou() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-lg w-full bg-card p-8 rounded-2xl shadow-xl text-center border border-border"
      >
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle className="w-12 h-12 text-green-600" />
        </motion.div>
        
        <h1 className="text-3xl font-bold text-foreground mb-4">شكراً لتواصلك معنا!</h1>
        <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
          تم استلام طلبك بنجاح. سيقوم أحد مستشارينا بالتواصل معك في أقرب وقت ممكن لمناقشة احتياجاتك.
        </p>
        
        <div className="space-y-4">
          <Link href="/">
            <Button className="w-full bg-primary hover:bg-primary/90 text-white py-6 text-lg rounded-xl shadow-md group">
              العودة للرئيسية
              <ArrowRight className="mr-2 group-hover:-translate-x-1 transition-transform" />
            </Button>
          </Link>
          
          <p className="text-sm text-gray-500 mt-6">
            هل الأمر عاجل؟ اتصل بنا مباشرة: <a href="tel:01025811936" className="text-primary font-bold hover:underline">01025811936</a>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
