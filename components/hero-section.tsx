"use client"

import { motion } from "framer-motion"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const services = [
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

export function HeroSection() {
  return (
    <section id="services" className="min-h-screen pt-24 pb-0 overflow-hidden">
      {/* Giant Typography Hero */}
      <div className="px-6 md:px-12 lg:px-20">
        {/* Oversized Headline */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative mb-8"
        >
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[10rem] xl:text-[12rem] font-black leading-[0.85] tracking-tight">
            <span className="block">انطلق</span>
            <span className="block text-primary">بمبيعاتك</span>
          </h1>
          
          {/* Decorative Golden Circle - Like the Logo */}
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="absolute top-8 left-8 md:top-12 md:left-16 lg:top-16 lg:left-24 w-12 h-12 md:w-16 md:h-16 lg:w-24 lg:h-24 rounded-full bg-primary"
          />
        </motion.div>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-xl mb-16"
        >
          إدارة تسويقية شاملة من كريتيڤيا وورلد
        </motion.p>
      </div>

      {/* Services Marquee */}
      <div className="border-y border-border py-6 mb-16 overflow-hidden">
        <div className="animate-marquee flex whitespace-nowrap">
          {[...services, ...services].map((service, index) => (
            <span
              key={index}
              className="inline-flex items-center mx-8 text-sm md:text-base font-medium"
            >
              <span className="w-2 h-2 rounded-full bg-primary ml-3" />
              {service}
            </span>
          ))}
        </div>
      </div>

      {/* Content Grid */}
      <div className="px-6 md:px-12 lg:px-20 pb-24">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Services List - Numbered */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-xs uppercase tracking-widest text-muted-foreground mb-8 block">
                خدماتنا
              </span>
              
              <div className="space-y-0">
                {services.map((service, index) => (
                  <div
                    key={index}
                    className="group flex items-start gap-4 py-4 border-b border-border/50 hover:border-primary/50 transition-colors cursor-default"
                  >
                    <span className="text-xs text-primary font-mono mt-1">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm md:text-base group-hover:text-primary transition-colors">
                      {service}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Visual Content - Portfolio Preview */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              {/* Main Visual Card */}
              <div className="relative aspect-[4/3] bg-foreground overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Image
                    src="/logo.png"
                    alt="Creativia World"
                    width={200}
                    height={100}
                    className="opacity-20 invert"
                  />
                </div>
                
                {/* Overlay Content */}
                <div className="absolute inset-0 flex flex-col justify-between p-8 md:p-12">
                  <div className="flex justify-between items-start">
                    <span className="text-background/60 text-xs uppercase tracking-widest">
                      Portfolio
                    </span>
                    <span className="text-background/60 text-xs">
                      2024
                    </span>
                  </div>
                  
                  <div>
                    <p className="text-background text-2xl md:text-3xl font-bold mb-6">
                      نماذج من أعمالنا المتميزة
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <Link
                        href="#portfolio"
                        className="group inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-3 text-sm font-semibold hover:bg-primary/90 transition-colors"
                      >
                        سابقة أعمالنا
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                      </Link>
                      <Link
                        href="#content"
                        className="group inline-flex items-center gap-2 bg-background text-foreground px-5 py-3 text-sm font-semibold hover:bg-background/90 transition-colors"
                      >
                        أمثلة للمحتوى
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 border-x border-b border-border">
                <div className="p-6 text-center border-l border-border">
                  <span className="block text-3xl md:text-4xl font-bold text-primary">+150</span>
                  <span className="text-xs text-muted-foreground">مشروع ناجح</span>
                </div>
                <div className="p-6 text-center border-l border-border">
                  <span className="block text-3xl md:text-4xl font-bold text-primary">+50</span>
                  <span className="text-xs text-muted-foreground">عميل سعيد</span>
                </div>
                <div className="p-6 text-center">
                  <span className="block text-3xl md:text-4xl font-bold text-primary">5+</span>
                  <span className="text-xs text-muted-foreground">سنوات خبرة</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
