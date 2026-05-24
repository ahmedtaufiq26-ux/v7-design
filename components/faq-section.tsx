"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { Plus, Minus } from "lucide-react"

const faqs = [
  {
    question: "ما هي مدة العقد؟",
    answer: "العقد الأساسي 3 أشهر كحد أدنى لضمان تحقيق نتائج ملموسة. بعد ذلك يمكن التجديد شهرياً."
  },
  {
    question: "هل تشمل الباقة تكلفة الإعلانات؟",
    answer: "لا، تكلفة الإعلانات المدفوعة غير مشمولة. نحن نقوم بإدارة وتحسين الحملات بينما يتم دفع ميزانية الإعلانات مباشرة للمنصات."
  },
  {
    question: "كم عدد المنشورات الشهرية؟",
    answer: "نقوم بإنشاء 15-20 محتوى شهرياً موزعة على منصات التواصل الاجتماعي، تشمل منشورات وستوريز وريلز."
  },
  {
    question: "ما هي طرق الدفع المتاحة؟",
    answer: "نقبل الدفع عبر التحويل البنكي وK-Net وبطاقات الائتمان."
  },
  {
    question: "ما هي مدة تسليم الموقع الإلكتروني؟",
    answer: "مدة تسليم الموقع تتراوح بين 2-4 أسابيع حسب حجم المشروع وتعقيده."
  },
  {
    question: "هل يمكن إلغاء الاشتراك؟",
    answer: "نعم، يمكنك إلغاء الاشتراك بعد انتهاء فترة العقد الأساسية (3 أشهر) مع إشعار مسبق قبل نهاية الشهر."
  },
  {
    question: "هل تقدمون تقارير دورية؟",
    answer: "نعم، نقدم تقارير شهرية مفصلة تتضمن أداء الحملات، نمو المتابعين، التفاعل، والتوصيات للتحسين."
  },
  {
    question: "ما هي المنصات التي تديرونها؟",
    answer: "نقوم بإدارة جميع منصات التواصل الاجتماعي الرئيسية: إنستغرام، تيك توك، سناب شات، تويتر، ولينكد إن."
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="py-24 md:py-32 bg-foreground text-background">
      <div className="px-6 md:px-12 lg:px-20">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="text-xs uppercase tracking-widest opacity-60 mb-4 block">
            الأسئلة الشائعة
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black">
            أجوبة لأسئلتك
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-x-16 gap-y-0">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="border-b border-background/20"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-start justify-between text-right py-6 gap-4"
              >
                <span className="text-lg font-medium text-right">{faq.question}</span>
                <span className="w-8 h-8 flex items-center justify-center bg-primary text-primary-foreground flex-shrink-0">
                  {openIndex === index ? (
                    <Minus className="w-4 h-4" />
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                </span>
              </button>
              
              <motion.div
                initial={false}
                animate={{
                  height: openIndex === index ? "auto" : 0,
                  opacity: openIndex === index ? 1 : 0,
                }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <p className="opacity-70 leading-relaxed pb-6">
                  {faq.answer}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
