"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { ArrowLeft, Check } from "lucide-react"

const serviceOptions = [
  "إدارة تسويقية شاملة",
  "التصوير",
  "بناء موقع إلكتروني",
]

export function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: "",
    projectName: "",
    projectField: "",
    services: [] as string[],
    whatsapp: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const toggleService = (service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <section id="contact" className="py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="px-6 md:px-12 lg:px-20 max-w-lg mx-auto text-center"
        >
          <div className="w-20 h-20 bg-primary flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-primary-foreground" />
          </div>
          <h2 className="text-3xl font-black mb-4">تم استلام طلبك</h2>
          <p className="text-muted-foreground">
            سنتواصل معك خلال 24 ساعة عبر واتساب
          </p>
        </motion.div>
      </section>
    )
  }

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="px-6 md:px-12 lg:px-20">
        <div className="grid lg:grid-cols-12 gap-16">
          {/* Left - Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <span className="text-xs uppercase tracking-widest text-muted-foreground mb-4 block">
              ابدأ الآن
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
              سجّل معنا
            </h2>
            <p className="text-lg text-muted-foreground mb-12 max-w-md">
              املأ النموذج وسنتواصل معك في أقرب وقت لمناقشة تفاصيل مشروعك
            </p>

            {/* Contact Info */}
            <div className="space-y-6">
              <div>
                <span className="text-xs uppercase tracking-widest text-muted-foreground mb-2 block">
                  واتساب
                </span>
                <a href="tel:+96512345678" className="text-2xl font-bold hover:text-primary transition-colors" dir="ltr">
                  +965 1234 5678
                </a>
              </div>
              <div>
                <span className="text-xs uppercase tracking-widest text-muted-foreground mb-2 block">
                  البريد الإلكتروني
                </span>
                <a href="mailto:hello@creativia.world" className="text-lg hover:text-primary transition-colors">
                  hello@creativia.world
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name & Project Name Row */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-3">
                    الاسم
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-0 py-4 bg-transparent border-0 border-b-2 border-border focus:outline-none focus:border-primary transition-colors text-lg"
                    placeholder="أدخل اسمك"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-3">
                    اسم المشروع
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.projectName}
                    onChange={(e) => setFormData(prev => ({ ...prev, projectName: e.target.value }))}
                    className="w-full px-0 py-4 bg-transparent border-0 border-b-2 border-border focus:outline-none focus:border-primary transition-colors text-lg"
                    placeholder="اسم مشروعك"
                  />
                </div>
              </div>

              {/* Project Field */}
              <div>
                <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-3">
                  مجال المشروع
                </label>
                <input
                  type="text"
                  required
                  value={formData.projectField}
                  onChange={(e) => setFormData(prev => ({ ...prev, projectField: e.target.value }))}
                  className="w-full px-0 py-4 bg-transparent border-0 border-b-2 border-border focus:outline-none focus:border-primary transition-colors text-lg"
                  placeholder="مثال: مطاعم، أزياء، عقارات..."
                />
              </div>

              {/* Services */}
              <div>
                <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-4">
                  الخدمة المطلوبة
                </label>
                <div className="flex flex-wrap gap-3">
                  {serviceOptions.map((service) => (
                    <button
                      key={service}
                      type="button"
                      onClick={() => toggleService(service)}
                      className={`px-5 py-3 text-sm font-medium transition-all ${
                        formData.services.includes(service)
                          ? "bg-foreground text-background"
                          : "bg-transparent border border-border hover:border-foreground"
                      }`}
                    >
                      {formData.services.includes(service) && (
                        <Check className="w-4 h-4 inline-block ml-2" />
                      )}
                      {service}
                    </button>
                  ))}
                </div>
              </div>

              {/* WhatsApp */}
              <div>
                <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-3">
                  رقم الواتساب
                </label>
                <input
                  type="tel"
                  required
                  value={formData.whatsapp}
                  onChange={(e) => setFormData(prev => ({ ...prev, whatsapp: e.target.value }))}
                  className="w-full px-0 py-4 bg-transparent border-0 border-b-2 border-border focus:outline-none focus:border-primary transition-colors text-lg"
                  placeholder="+965 XXXX XXXX"
                  dir="ltr"
                />
              </div>

              {/* Submit */}
              <div className="pt-6">
                <button
                  type="submit"
                  className="group flex items-center gap-3 bg-primary text-primary-foreground px-8 py-5 font-semibold hover:bg-primary/90 transition-colors"
                >
                  ابدأ مشروعك الآن
                  <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
