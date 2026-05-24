"use client"

import Link from "next/link"
import Image from "next/image"
import { Instagram, Send } from "lucide-react"

const navLinks = [
  { href: "#services", label: "خدماتنا" },
  { href: "#pricing", label: "الأسعار" },
  { href: "#photography", label: "التصوير" },
  { href: "#websites", label: "المواقع" },
  { href: "#faq", label: "الأسئلة" },
  { href: "#contact", label: "تواصل معنا" },
]

export function Footer() {
  return (
    <footer className="bg-secondary/50 border-t border-border">
      {/* Main Footer */}
      <div className="px-6 md:px-12 lg:px-20 py-16">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block mb-6">
              <Image
                src="/logo.png"
                alt="Creativia World"
                width={160}
                height={60}
                className="h-12 w-auto"
              />
            </Link>
            <p className="text-muted-foreground max-w-xs leading-relaxed">
              وكالة تسويق رقمي متميزة في الكويت متخصصة في بناء العلامات التجارية وإدارة المحتوى
            </p>
          </div>
          
          {/* Navigation */}
          <div className="lg:col-span-4">
            <span className="text-xs uppercase tracking-widest text-muted-foreground mb-6 block">
              التنقل
            </span>
            <div className="grid grid-cols-2 gap-y-3 gap-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-foreground/70 hover:text-foreground transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          
          {/* Social & Contact */}
          <div className="lg:col-span-4">
            <span className="text-xs uppercase tracking-widest text-muted-foreground mb-6 block">
              تواصل معنا
            </span>
            <div className="flex gap-3 mb-6">
              <a 
                href="#" 
                className="w-12 h-12 bg-foreground text-background flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-12 h-12 bg-foreground text-background flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Send className="w-5 h-5" />
              </a>
            </div>
            <p className="text-sm text-muted-foreground" dir="ltr">
              +965 1234 5678
            </p>
            <p className="text-sm text-muted-foreground">
              hello@creativia.world
            </p>
          </div>
        </div>
      </div>
      
      {/* Bottom Bar */}
      <div className="px-6 md:px-12 lg:px-20 py-6 border-t border-border">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© 2024 Creativia World. جميع الحقوق محفوظة.</p>
          <p>صُنع في الكويت</p>
        </div>
      </div>
    </footer>
  )
}
