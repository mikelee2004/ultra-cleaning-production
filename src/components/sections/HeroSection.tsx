
'use client';

import { motion } from 'motion/react';
import { useRouter, usePathname } from 'next/navigation';
import { ChevronDown } from 'lucide-react';
import { contacts } from '@/lib/contacts';
import { scrollToSection } from '@/lib/scrollTo';

export default function HeroSection() {
  const router = useRouter();
  const pathname = usePathname();

  const handleCalc = () =>
    scrollToSection('calc', p => router.push(p), pathname);

  return (
    <section className="
      relative isolate flex min-h-[100svh] items-center
      overflow-hidden
      pt-[110px] pb-20
      max-md:pt-[100px] max-md:pb-24
      max-sm:pt-[90px] max-sm:pb-24
    ">

      {/* Фоновое видео */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/hero-poster.jpg"
        className="
          absolute inset-0 -z-20
          h-full w-full object-cover
          object-center
        "
      >
        <source src="/hero.mp4" type="video/mp4" />
      </video>

      {/* Оверлей */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background: 'linear-gradient(135deg, rgba(28,43,58,0.88) 0%, rgba(220,38,38,0.15) 100%)',
        }}
      />

      {/* Контент */}
      <div className="
        relative z-10 w-full
        max-w-[1300px] mx-auto
        px-8
        max-md:px-6
        max-sm:px-5
      ">
        <div className="max-w-[800px]">

          {/* H1 */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="
              text-[clamp(36px,5.5vw,64px)]
              max-sm:text-[clamp(34px,9vw,44px)]
              font-black text-white
              leading-[1.08]
              tracking-[-0.04em]
              mb-6
              max-sm:mb-5
              max-sm:leading-[1.08]
            "
          >
            Профессиональная уборка в{' '}
            <span className="text-[#E02B2B]">
              Краснодаре
            </span>{' '}
            — приедем сегодня
          </motion.h1>

          {/* Подзаголовок */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="
              text-[clamp(16px,1.8vw,20px)]
              max-sm:text-[16px]
              text-white/90
              mb-8
              max-sm:mb-7
              leading-[1.5]
              max-w-[580px]
            "
          >
            Используем эко-химию, даём 100% гарантию результата.
            Убираем квартиры, дома и офисы круглосуточно.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="
              flex flex-wrap gap-4
              max-sm:flex-col
              max-sm:gap-3
              max-sm:w-full
              max-sm:max-w-[420px]
            "
          >
            {/* Рассчитать стоимость */}
            <button
              onClick={handleCalc}
              className="
                px-8 py-[18px]
                max-sm:w-full
                max-sm:px-5
                max-sm:py-[17px]
                rounded-2xl
                bg-[#A70000]
                text-white font-bold text-base
                border-none cursor-pointer
                hover:bg-[#900000]
                hover:-translate-y-0.5
                active:translate-y-0
                transition-all duration-200
              "
            >
              Рассчитать стоимость
            </button>

            {/* WhatsApp */}
            <a
              href={contacts.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Написать в WhatsApp"
              className="
                flex items-center justify-center gap-2
                px-8 py-[18px]
                max-sm:w-full
                max-sm:px-5
                max-sm:py-[17px]
                rounded-2xl
                border-2 border-white/30
                text-white font-bold text-base
                no-underline
                backdrop-blur-lg
                hover:bg-white/20
                active:bg-white/15
                transition-colors duration-200
              "
            >
              <WhatsAppIcon />
              WhatsApp
            </a>
          </motion.div>

        </div>
      </div>

      {/* Скролл-индикатор */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="
          absolute bottom-6 left-0 right-0
          flex justify-center
          text-white/50 z-10
          max-sm:bottom-5
        "
        aria-hidden="true"
      >
        <ChevronDown size={28} />
      </motion.div>

    </section>
  );
}

/* WhatsApp SVG */
function WhatsAppIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
