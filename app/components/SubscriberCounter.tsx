"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useState } from "react";
import { scaleIn } from "../animations/variants";

export default function SubscriberCounter() {
  const [targetSubscribers] = useState(100247); // 시작 구독자 수
  const count = useMotionValue(100000);
  const rounded = useTransform(count, (latest) =>
    Math.round(latest).toLocaleString("ko-KR")
  );
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const controls = animate(count, targetSubscribers, {
      duration: 3,
      ease: "easeOut",
      onComplete: () => {
        // 애니메이션 완료 후 랜덤하게 증가
        setIsAnimating(true);
      },
    });

    return () => controls.stop();
  }, [count, targetSubscribers]);

  useEffect(() => {
    if (!isAnimating) return;

    const interval = setInterval(() => {
      // 5~15초마다 1~3명씩 랜덤 증가
      const increment = Math.floor(Math.random() * 3) + 1;
      const currentValue = count.get();
      animate(count, currentValue + increment, {
        duration: 1.5,
        ease: "easeOut",
      });
    }, (Math.random() * 10 + 5) * 1000);

    return () => clearInterval(interval);
  }, [isAnimating, count]);

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="bg-dark/60 backdrop-blur-sm rounded-2xl p-8 border-2 border-gray-800 relative overflow-hidden"
          {...scaleIn}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          whileHover={{
            borderColor: "rgb(239, 68, 68)",
            boxShadow: "0 0 40px rgba(239, 68, 68, 0.3)",
          }}
        >
          {/* Background Animation */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10"
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              backgroundSize: "200% 200%",
            }}
          />

          <div className="relative z-10 text-center">
            <motion.div
              className="inline-block mb-4"
              animate={{
                y: [0, -10, 0],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <span className="text-6xl">📺</span>
            </motion.div>

            <h3 className="text-2xl font-bold text-white mb-2">
              실시간 구독자 수
            </h3>
            <p className="text-gray-400 mb-6">
              지금 이 순간에도 증가하고 있어요!
            </p>

            <motion.div className="relative inline-block">
              <motion.div
                className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{
                  backgroundSize: "200% 200%",
                }}
              >
                {rounded}
              </motion.div>

              {/* Sparkle Effect */}
              <motion.div
                className="absolute -top-4 -right-4 text-4xl"
                animate={{
                  scale: [0, 1, 0],
                  rotate: [0, 180, 360],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 1,
                }}
              >
                ✨
              </motion.div>
            </motion.div>

            <div className="mt-6 flex items-center justify-center gap-2 text-green-400">
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                }}
              >
                ▲
              </motion.div>
              <span className="font-semibold">실시간으로 증가 중!</span>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-700">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-primary">+247</div>
                  <div className="text-sm text-gray-400 mt-1">오늘 증가</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-secondary">
                    +1.2K
                  </div>
                  <div className="text-sm text-gray-400 mt-1">이번 주</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
