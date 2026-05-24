"use client"

const clients = [
  "شركة الخليج",
  "مجموعة النور",
  "بيت التمويل",
  "الكويت للتجارة",
  "مؤسسة الرائد",
  "شركة الأمل",
  "مجموعة الفهد",
  "شركة البدر",
]

export function ClientLogosSection() {
  return (
    <section className="py-12 border-y border-foreground bg-foreground text-background overflow-hidden">
      <div className="relative">
        {/* Scrolling Container */}
        <div className="animate-marquee flex whitespace-nowrap">
          {[...clients, ...clients, ...clients, ...clients].map((client, index) => (
            <span
              key={index}
              className="inline-flex items-center mx-12 text-xl md:text-2xl font-bold opacity-60 hover:opacity-100 transition-opacity"
            >
              <span className="w-3 h-3 rounded-full bg-primary ml-4" />
              {client}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
