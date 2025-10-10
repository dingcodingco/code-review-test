"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { fadeInUp, scaleIn } from "../animations/variants";

interface Video {
  id: string;
  title: string;
  thumbnail: string;
  views: string;
  uploadDate: string;
  duration: string;
  description: string;
}

export default function LatestVideos() {
  const [videos] = useState<Video[]>([
    {
      id: "1",
      title: "Next.js 15 새로운 기능 완벽 정리",
      thumbnail: "🚀",
      views: "15.2K",
      uploadDate: "2일 전",
      duration: "18:45",
      description: "Next.js 15의 모든 새로운 기능을 실습과 함께 알아봅니다",
    },
    {
      id: "2",
      title: "React Server Components 실전 활용법",
      thumbnail: "⚛️",
      views: "12.8K",
      uploadDate: "5일 전",
      duration: "22:30",
      description: "RSC를 활용한 성능 최적화 전략을 배워봅니다",
    },
    {
      id: "3",
      title: "TypeScript 5.0 마스터하기",
      thumbnail: "📘",
      views: "18.5K",
      uploadDate: "1주 전",
      duration: "25:15",
      description: "타입스크립트 5.0의 핵심 기능을 실습합니다",
    },
    {
      id: "4",
      title: "Tailwind CSS 고급 테크닉",
      thumbnail: "🎨",
      views: "20.1K",
      uploadDate: "1주 전",
      duration: "16:20",
      description: "프로처럼 Tailwind를 사용하는 방법",
    },
  ]);

  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section className="py-20 px-4 bg-gray-900/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          {...fadeInUp}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-block mb-4"
            animate={{
              rotate: [0, 10, -10, 10, 0],
              scale: [1, 1.1, 1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 3,
            }}
          >
            <span className="text-5xl">🎬</span>
          </motion.div>
          <h2 className="text-4xl font-bold text-white mb-4">최신 영상</h2>
          <p className="text-gray-400">
            따끈따끈한 새 영상을 가장 먼저 만나보세요!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              className="group relative bg-dark/50 rounded-xl overflow-hidden border border-gray-800 hover:border-primary transition-all cursor-pointer"
              {...scaleIn}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              onHoverStart={() => setHoveredId(video.id)}
              onHoverEnd={() => setHoveredId(null)}
            >
              {/* Thumbnail */}
              <div className="relative aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center overflow-hidden">
                <motion.div
                  className="text-8xl"
                  animate={
                    hoveredId === video.id
                      ? {
                          scale: [1, 1.2, 1],
                          rotate: [0, 10, -10, 0],
                        }
                      : {}
                  }
                  transition={{
                    duration: 0.5,
                  }}
                >
                  {video.thumbnail}
                </motion.div>

                {/* Duration Badge */}
                <div className="absolute bottom-3 right-3 bg-black/80 px-2 py-1 rounded text-white text-sm font-semibold">
                  {video.duration}
                </div>

                {/* NEW Badge */}
                {index < 2 && (
                  <motion.div
                    className="absolute top-3 left-3 bg-primary px-3 py-1 rounded-full text-white text-xs font-bold"
                    animate={{
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                    }}
                  >
                    NEW
                  </motion.div>
                )}

                {/* Play Button Overlay */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center bg-black/40"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredId === video.id ? 1 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.div
                    className="w-20 h-20 bg-primary rounded-full flex items-center justify-center"
                    initial={{ scale: 0 }}
                    animate={{ scale: hoveredId === video.id ? 1 : 0 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <span className="text-white text-3xl ml-1">▶</span>
                  </motion.div>
                </motion.div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-xl font-bold text-white mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                  {video.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {video.description}
                </p>

                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <motion.span
                        animate={{
                          scale: [1, 1.2, 1],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                        }}
                      >
                        👁️
                      </motion.span>
                      {video.views}
                    </span>
                    <span>{video.uploadDate}</span>
                  </div>

                  <motion.button
                    className="text-primary hover:text-red-600 font-semibold flex items-center gap-1"
                    whileHover={{ scale: 1.1, x: 5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    시청하기
                    <span>→</span>
                  </motion.button>
                </div>
              </div>

              {/* Hover Border Glow */}
              <motion.div
                className="absolute inset-0 rounded-xl pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: hoveredId === video.id ? 1 : 0,
                  boxShadow:
                    hoveredId === video.id
                      ? "0 0 30px rgba(239, 68, 68, 0.5)"
                      : "none",
                }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          className="text-center mt-12"
          {...fadeInUp}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <motion.a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary hover:bg-red-600 text-white px-8 py-4 rounded-lg font-semibold transition-all"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 30px rgba(239, 68, 68, 0.5)",
            }}
            whileTap={{ scale: 0.95 }}
          >
            전체 영상 보기
            <motion.span
              animate={{
                x: [0, 5, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
              }}
            >
              →
            </motion.span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
