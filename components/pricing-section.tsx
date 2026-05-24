"use client"

import { motion } from "framer-motion"
import { Check, X, ArrowLeft } from "lucide-react"
import Link from "next/link"

const includedServices = [
  "نسوّق مشروعك بكل احترافية",
  "دراسة السوق بالكامل وبناء استراتيجية تسويق شاملة",
  "بناء استراتيجية محتوى مخصصة",
  "إدارة حسابات التواصل الاجتماعي",
  "إدارة الموقع الإلكتروني",
  "إنشاء ونشر محتوى شهري",
  "إدارة الحملات الإعلانية",
  "متابعة فريق المبيعات",
  "التسويق بالأداء",
  "تقارير دورية",
  "تطوير مستمر",
]

const excludedServices = [
  "التصوير",
  "بناء المواقع",
  "تكلفة الإعلانات المدفوعة",
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-24 md:py-32">
      <div className="px-6 md:px-12 lg:px-20">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="text-xs uppercase tracking-widest text-muted-foreground mb-4 block">
            الإدارة التسويقية الشاملة
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black">
            كل ما يحتاجه
            <br />
            <span className="text-primary">مشروعك للنجاح</span>
          </h2>
        </motion.div>

        {/* Pricing Layout */}
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Price Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-4"
          >
            <div className="bg-foreground text-background p-8 md:p-10 h-full flex flex-col">
              <span className="text-xs uppercase tracking-widest opacity-60 mb-8">
                السعر الشهري
              </span>
              
              <div className="flex-1">
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-6xl md:text-7xl font-black">200</span>
                  <span className="text-lg opacity-60">د.ك</span>
                </div>
                <p className="text-sm opacity-60 mb-8">
                  باقة شاملة لإدارة تسويق مشروعك
                </p>
              </div>

              <Link
                href="#contact"
                className="group flex items-center justify-center gap-3 bg-primary text-primary-foreground px-6 py-4 font-semibold hover:bg-primary/90 transition-colors"
              >
                سوّق مشروعك الآن
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>

          {/* Services List */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-8"
          >
            <div className="border border-border h-full">
              {/* Included */}
              <div className="p-8 md:p-10">
                <span className="text-xs uppercase tracking-widest text-muted-foreground mb-6 block">
                  ما يشمله العرض
                </span>
                <div className="grid md:grid-cols-2 gap-x-8 gap-y-4">
                  {includedServices.map((service, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 py-2 border-b border-border/30"
                    >
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{service}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Excluded */}
              <div className="p-8 md:p-10 bg-muted/30 border-t border-border">
                <span className="text-xs uppercase tracking-widest text-muted-foreground mb-6 block">
                  غير مشمول
                </span>
                <div className="flex flex-wrap gap-6">
                  {excludedServices.map((service, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 text-muted-foreground"
                    >
                      <X className="w-4 h-4" />
                      <span className="text-sm">{service}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
