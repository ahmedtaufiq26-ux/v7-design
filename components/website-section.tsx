"use client"

import { motion } from "framer-motion"
import { Check, ArrowLeft } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const features = [
  "بحث كامل لمواقع المنافسين",
  "بناء هيكل عام للموقع متوافق مع أهدافك",
  "تصميم مخصص لمشروعك",
  "إضافة 30 منتج",
  "لغتان (عربي وإنجليزي)",
  "كتابة محتوى الصفحات ووصف المنتجات بشكل بيعي",
  "إضافة صور مناسبة لمشروعك",
  "إضافة طرق دفع محلية وعالمية",
  "الاستضافة مجانية لمدة عام",
  "دومين مجاني",
]

export function WebsiteSection() {
  return (
    <section id="websites" className="py-24 md:py-32">
      <div className="px-6 md:px-12 lg:px-20">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="text-xs uppercase tracking-widest text-muted-foreground mb-4 block">
            بناء المواقع
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black max-w-4xl">
            موقع إلكتروني مميز
            <br />
            <span className="text-primary">يضمن نجاح مشروعك</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Website Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 order-2 lg:order-1"
          >
            {/* Browser Window */}
            <div className="bg-foreground p-4 pb-0">
              {/* Browser Bar */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-background/20" />
                  <div className="w-3 h-3 rounded-full bg-background/20" />
                  <div className="w-3 h-3 rounded-full bg-background/20" />
                </div>
                <div className="flex-1 bg-background/10 rounded h-7 flex items-center px-3">
                  <span className="text-xs text-background/40">www.yourwebsite.com</span>
                </div>
              </div>
              
              {/* Screen Content */}
              <div className="aspect-[16/10] bg-background overflow-hidden">
                <div className="p-8 h-full flex flex-col">
                  {/* Nav */}
                  <div className="flex items-center justify-between mb-12">
                    <div className="w-24 h-6 bg-foreground/10 rounded" />
                    <div className="flex gap-6">
                      <div className="w-12 h-3 bg-foreground/10 rounded" />
                      <div className="w-12 h-3 bg-foreground/10 rounded" />
                      <div className="w-12 h-3 bg-foreground/10 rounded" />
                    </div>
                  </div>
                  
                  {/* Hero Content */}
                  <div className="flex-1 flex items-center">
                    <div className="w-full">
                      <div className="flex gap-8 items-center">
                        <div className="flex-1">
                          <div className="w-3/4 h-8 bg-foreground/10 rounded mb-4" />
                          <div className="w-1/2 h-4 bg-foreground/5 rounded mb-6" />
                          <div className="w-32 h-10 bg-primary rounded" />
                        </div>
                        <div className="w-1/3 aspect-square bg-foreground/5 rounded-lg hidden md:block" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Bar */}
            <div className="grid grid-cols-2 border border-t-0 border-border">
              <div className="p-6 text-center border-l border-border">
                <span className="block text-3xl font-bold text-primary">175</span>
                <span className="text-xs text-muted-foreground">د.ك يبدأ من</span>
              </div>
              <div className="p-6 text-center">
                <span className="block text-3xl font-bold text-primary">60</span>
                <span className="text-xs text-muted-foreground">د.ك اشتراك سنوي</span>
              </div>
            </div>
          </motion.div>

          {/* Features & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-5 order-1 lg:order-2"
          >
            {/* Features List */}
            <div className="space-y-0 mb-10">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 py-3 border-b border-border/50"
                >
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>

            {/* Discount Badge */}
            <div className="bg-primary/10 border border-primary/20 p-4 mb-8">
              <p className="text-sm font-medium">
                خصم يصل إلى 25% عند التعاقد على إدارة التسويق الشاملة
              </p>
            </div>

            {/* CTA */}
            <Link
              href="#contact"
              className="group inline-flex items-center gap-3 bg-foreground text-background px-6 py-4 font-semibold hover:bg-foreground/90 transition-colors"
            >
              احصل على موقع الآن
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
