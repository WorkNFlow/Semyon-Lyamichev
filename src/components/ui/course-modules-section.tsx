"use client";

import { useEffect, useRef, useState } from 'react';
import DisplayCards from './display-cards';
import { BookOpen, Code, Bot, Rocket, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const courseModules = [
  {
    title: "Введение",
    description: "Знакомство с платформой и целями",
    icon: <BookOpen className="w-5 h-5" />,
    lessons: [
      "Как проходить курс эффективно",
      "Знакомство с AI инструментами",
      "Постановка целей на обучение"
    ]
  },
  {
    title: "Основы Web Dev",
    description: "Базовые технологии веба",
    icon: <Code className="w-5 h-5" />,
    lessons: [
      "Структура современных веб-приложений",
      "Основы HTML/CSS/JS для понимания",
      "Работа с DOM и браузером"
    ]
  },
  {
    title: "Работа с ИИ",
    description: "Генерация кода с помощью нейросетей",
    icon: <Bot className="w-5 h-5" />,
    lessons: [
      "Промпт-инжиниринг для разработчиков",
      "Использование Cursor и GitHub Copilot",
      "Создание компонентов с нуля через AI"
    ]
  },
  {
    title: "Публикация",
    description: "Деплой и запуск проекта",
    icon: <Rocket className="w-5 h-5" />,
    lessons: [
      "Выбор хостинга (Vercel, Netlify)",
      "Привязка домена",
      "Оптимизация и финальные штрихи"
    ]
  }
];

export function CourseModulesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const VH_PER_ITEM = 60; 
  const END_PADDING_VH = 60; 
  const totalVh = (courseModules.length - 1) * VH_PER_ITEM + END_PADDING_VH + 100; 

  useEffect(() => {
    const onScroll = () => {
      const el = containerRef.current;
      if (!el) return;

      const scrolledIn = -el.getBoundingClientRect().top;
      const vh = window.innerHeight;
      const stepPx = VH_PER_ITEM * (vh / 100);

      if (scrolledIn <= 0) {
        setActiveIndex(0);
        return;
      }

      const idx = Math.min(
        Math.floor(scrolledIn / stepPx),
        courseModules.length - 1
      );
      
      setActiveIndex(idx);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); 
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activeModule = courseModules[activeIndex];

  return (
    <div
      ref={containerRef}
      className="relative w-full"
      style={{ height: `${totalVh}vh` }}
      id="program"
    >
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center bg-background py-10 md:py-0">
        
        {/* Title for the whole section */}
        <div className="text-center mb-8 md:mb-0 md:absolute md:top-24 md:left-0 md:right-0 z-30">
          <h2 className="text-3xl md:text-5xl font-bold">Программа курса</h2>
        </div>

        <div className="max-w-6xl mx-auto w-full px-4 flex flex-col md:flex-row items-center justify-center md:justify-between gap-12 md:gap-20 lg:gap-32 relative z-20">
          
          {/* Cards Container */}
          <div className="w-full md:w-[45%] flex items-center justify-center lg:justify-end scale-[0.65] sm:scale-75 md:scale-90 lg:scale-100 origin-center md:origin-right h-[300px] md:h-auto">
            <DisplayCards cards={courseModules} activeIndex={activeIndex} />
          </div>

          {/* Text Content */}
          <div className="w-full md:w-[50%] flex flex-col space-y-4 md:space-y-6 md:pl-8 h-[350px] md:h-auto overflow-y-auto hide-scrollbar">
            <AnimatePresence mode="wait">
              <motion.div 
                key={activeIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <h2 className="text-sm font-bold tracking-widest text-muted-foreground uppercase flex items-center gap-2">
                    <span className="w-8 h-px bg-accent"></span>
                    Модуль {activeIndex + 1}
                  </h2>
                  <h3 className="text-2xl sm:text-3xl md:text-5xl font-bold text-foreground leading-tight">
                    {activeModule.title}
                  </h3>
                  <p className="text-base sm:text-lg text-muted-foreground">
                    {activeModule.description}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-border/50">
                  <h4 className="text-base md:text-lg font-semibold">В этом модуле:</h4>
                  <ul className="space-y-3">
                    {activeModule.lessons.map((lesson, idx) => (
                      <motion.li 
                        key={idx} 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + idx * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-sm sm:text-base text-foreground/80 leading-snug">{lesson}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          
        </div>

        {/* Background Decorative elements */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px]" />
        </div>
      </div>
      
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
