"use client"

import { motion } from "framer-motion"
import { X, ArrowLeft, Play } from "lucide-react"
import Link from "next/link"

const services = [
  "تصوير من متجرك",
  "تصوير منتجك",
  "تصوير شخصي لك",
  "تصوير موديلز",
  "تغطيات ومقابلات",
]

const excluded = [
  "تكلفة الموديلز",
  "تأجير اللوكيشنز",
]

export function PhotographySection() {
  return (
    <section id="photography" className="py-24 md:py-32 bg-secondary/30">
      <div className="px-6 md:px-12 lg:px-20">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="text-xs uppercase tracking-widest text-muted-foreground mb-4 block">
            التصوير الاحترافي
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black max-w-3xl">
            التصوير من
            <br />
            <span className="text-primary">أرض الواقع</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <p className="text-lg text-muted-foreground mb-10 max-w-md">
              لا تريد التصوير بنفسك؟ لا تقلق، سنكمل نحن هذه الخطوة بدلاً عنك
            </p>

            {/* Services List */}
            <div className="space-y-0 mb-10">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 py-4 border-b border-border/50"
                >
                  <span className="text-xs text-primary font-mono">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span>{service}</span>
                </div>
              ))}
            </div>

            {/* Price Card */}
            <div className="bg-foreground text-background p-8 mb-6">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-xs opacity-60">السعر يبدأ من</span>
              </div>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-5xl font-black">150</span>
                <span className="opacity-60">د.ك</span>
              </div>
              <p className="text-sm opacity-60 mb-6">لـ 10 فيديوهات</p>
              
              {/* Discount Badge */}
              <div className="inline-block px-4 py-2 bg-primary text-primary-foreground text-sm font-medium">
                خصم يصل إلى 25% عند التعاقد على إدارة التسويق الشاملة
              </div>
            </div>

            {/* Excluded */}
            <div className="flex flex-wrap gap-4 mb-8">
              {excluded.map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-muted-foreground text-sm">
                  <X className="w-4 h-4" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <Link
              href="#contact"
              className="group inline-flex items-center gap-3 bg-primary text-primary-foreground px-6 py-4 font-semibold hover:bg-primary/90 transition-colors"
            >
              صوّر مشروعك الآن
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          {/* Video Gallery */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="grid grid-cols-3 gap-3">
              {/* Large Video */}
              <div className="col-span-2 row-span-2 aspect-square bg-foreground relative overflow-hidden group cursor-pointer">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 text-primary-foreground mr-[-2px]" fill="currentColor" />
                  </div>
                </div>
                <span className="absolute bottom-4 right-4 text-background text-xs opacity-60">
                  نماذج أعمال
                </span>
              </div>

              {/* Small Videos */}
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="aspect-[9/16] bg-muted relative overflow-hidden group cursor-pointer"
                >
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-foreground/20">
                    <Play className="w-8 h-8 text-background" fill="currentColor" />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
