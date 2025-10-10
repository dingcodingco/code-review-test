"use client";

import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-dark via-gray-900 to-dark">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="fixed w-full bg-dark/90 backdrop-blur-sm z-50 border-b border-gray-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <span className="text-2xl font-bold text-primary">딩코딩코</span>
              <motion.span
                className="text-secondary"
                animate={{
                  rotate: [0, 10, -10, 10, 0],
                  scale: [1, 1.2, 1, 1.2, 1]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 3
                }}
              >
                🎮
              </motion.span>
            </motion.div>
            <div className="hidden md:flex space-x-8">
              {["홈", "영상", "소개", "연락"].map((item, index) => (
                <motion.a
                  key={item}
                  href={`#${["home", "videos", "about", "contact"][index]}`}
                  className="text-gray-300 hover:text-primary transition-colors"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                >
                  {item}
                </motion.a>
              ))}
            </div>
            <motion.a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              구독하기
            </motion.a>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            className="mb-8 flex justify-center"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 15,
              duration: 0.8
            }}
          >
            <motion.div
              className="w-32 h-32 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-6xl"
              animate={{
                y: [0, -20, 0],
                rotate: [0, 5, -5, 0]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              whileHover={{ scale: 1.2, rotate: 360 }}
            >
              🎮
            </motion.div>
          </motion.div>
          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <motion.span
              className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ["0%", "100%", "0%"],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{ backgroundSize: "200% 100%" }}
            >
              딩코딩코
            </motion.span>
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-gray-300 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            코딩의 재미를 전하는 유튜버 🚀
          </motion.p>
          <motion.p
            className="text-lg text-gray-400 max-w-2xl mx-auto mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            프로그래밍 튜토리얼부터 실전 프로젝트까지,<br />
            함께 코딩의 즐거움을 나눠요!
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            <motion.a
              href="#videos"
              className="bg-primary hover:bg-red-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all"
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(239, 68, 68, 0.5)" }}
              whileTap={{ scale: 0.95 }}
            >
              최신 영상 보기
            </motion.a>
            <motion.a
              href="#about"
              className="bg-gray-800 hover:bg-gray-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              채널 소개
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { value: "100K+", label: "구독자", color: "primary", delay: 0 },
              { value: "500+", label: "업로드 영상", color: "secondary", delay: 0.2 },
              { value: "10M+", label: "총 조회수", color: "primary", delay: 0.4 }
            ].map((stat, index) => (
              <motion.div
                key={index}
                className={`bg-dark/50 p-8 rounded-xl border border-gray-800 hover:border-${stat.color} transition-colors`}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: stat.delay }}
                whileHover={{
                  scale: 1.05,
                  y: -10,
                  boxShadow: `0 10px 30px rgba(${stat.color === 'primary' ? '239, 68, 68' : '6, 182, 212'}, 0.3)`
                }}
              >
                <motion.div
                  className={`text-4xl font-bold text-${stat.color} mb-2`}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: stat.delay + 0.3 }}
                >
                  {stat.value}
                </motion.div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Videos Section */}
      <section id="videos" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="text-4xl font-bold text-center mb-4 text-white"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            인기 영상
          </motion.h2>
          <motion.p
            className="text-center text-gray-400 mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            가장 사랑받는 영상들을 만나보세요
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Next.js 14 완벽 가이드", views: "50K", thumbnail: "🎯" },
              { title: "React 실전 프로젝트", views: "45K", thumbnail: "⚛️" },
              { title: "TypeScript 마스터하기", views: "40K", thumbnail: "📘" },
              { title: "Tailwind CSS 디자인", views: "38K", thumbnail: "🎨" },
              { title: "풀스택 개발 로드맵", views: "55K", thumbnail: "🗺️" },
              { title: "코딩 테스트 정복", views: "60K", thumbnail: "💪" }
            ].map((video, index) => (
              <motion.div
                key={index}
                className="bg-gray-900 rounded-xl overflow-hidden cursor-pointer border border-gray-800 hover:border-primary"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{
                  scale: 1.05,
                  y: -10,
                  transition: { duration: 0.3 }
                }}
              >
                <motion.div
                  className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-6xl"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.span
                    animate={{
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 1
                    }}
                  >
                    {video.thumbnail}
                  </motion.span>
                </motion.div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-2">{video.title}</h3>
                  <div className="flex items-center justify-between text-gray-400 text-sm">
                    <span>조회수 {video.views}</span>
                    <motion.span
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      📺
                    </motion.span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-gray-900/50">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            className="text-4xl font-bold text-center mb-4 text-white"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            채널 소개
          </motion.h2>
          <motion.p
            className="text-center text-gray-400 mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            딩코딩코를 소개합니다
          </motion.p>

          <motion.div
            className="bg-dark/50 rounded-2xl p-8 border border-gray-800"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ borderColor: "rgb(239, 68, 68)" }}
          >
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <motion.div
                className="w-40 h-40 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-7xl flex-shrink-0"
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.1, 1]
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
                whileHover={{ scale: 1.2 }}
              >
                🎮
              </motion.div>
              <div className="flex-1">
                <motion.h3
                  className="text-2xl font-bold text-white mb-4"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  안녕하세요, 딩코딩코입니다!
                </motion.h3>
                <motion.p
                  className="text-gray-300 mb-4 leading-relaxed"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  프로그래밍의 재미와 실용성을 함께 전달하는 코딩 유튜버입니다.
                  초보자도 쉽게 따라할 수 있는 튜토리얼부터 실전 프로젝트까지,
                  다양한 콘텐츠로 여러분의 개발 여정을 함께합니다.
                </motion.p>
                <motion.div
                  className="flex flex-wrap gap-2"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  {["React", "Next.js", "TypeScript", "Node.js", "Python"].map((tech, index) => (
                    <motion.span
                      key={tech}
                      className={`${index % 2 === 0 ? 'bg-primary/20 text-primary' : 'bg-secondary/20 text-secondary'} px-3 py-1 rounded-full text-sm`}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                      whileHover={{ scale: 1.2, y: -5 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </motion.div>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {[
              { emoji: "🎓", title: "교육 콘텐츠", desc: "체계적인 커리큘럼으로 기초부터 실전까지" },
              { emoji: "💻", title: "실전 프로젝트", desc: "실무에서 바로 쓸 수 있는 프로젝트 개발" }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="bg-dark/50 p-6 rounded-xl border border-gray-800"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                whileHover={{
                  scale: 1.05,
                  borderColor: "rgb(239, 68, 68)",
                  boxShadow: "0 10px 30px rgba(239, 68, 68, 0.2)"
                }}
              >
                <motion.div
                  className="text-3xl mb-3"
                  whileHover={{ scale: 1.3, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  {item.emoji}
                </motion.div>
                <h4 className="text-xl font-semibold text-white mb-2">{item.title}</h4>
                <p className="text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            className="text-4xl font-bold mb-4 text-white"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            함께 하고 싶으신가요?
          </motion.h2>
          <motion.p
            className="text-gray-400 mb-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            구독과 좋아요로 응원해주세요!
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {[
              { href: "https://youtube.com", text: "YouTube", emoji: "📺", color: "primary" },
              { href: "https://github.com", text: "GitHub", emoji: "💻", color: "gray" },
              { href: "https://twitter.com", text: "Twitter", emoji: "🐦", color: "secondary" }
            ].map((link, index) => (
              <motion.a
                key={link.text}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${
                  link.color === 'primary' ? 'bg-primary hover:bg-red-600' :
                  link.color === 'gray' ? 'bg-gray-800 hover:bg-gray-700' :
                  'bg-secondary hover:bg-cyan-500'
                } text-white px-8 py-4 rounded-lg font-semibold transition-all flex items-center justify-center gap-2`}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                whileHover={{
                  scale: 1.1,
                  y: -5,
                  boxShadow: `0 10px 30px rgba(${
                    link.color === 'primary' ? '239, 68, 68' :
                    link.color === 'gray' ? '75, 85, 99' :
                    '6, 182, 212'
                  }, 0.4)`
                }}
                whileTap={{ scale: 0.95 }}
              >
                <span>{link.text}</span>
                <motion.span
                  animate={{
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.2, 1]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 1
                  }}
                >
                  {link.emoji}
                </motion.span>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <motion.footer
        className="bg-dark border-t border-gray-800 py-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-400">
          <p className="mb-2">© 2024 딩코딩코. All rights reserved.</p>
          <motion.p
            className="text-sm"
            animate={{
              scale: [1, 1.05, 1]
            }}
            transition={{
              duration: 2,
              repeat: Infinity
            }}
          >
            코딩의 즐거움을 함께 나눠요! 🚀
          </motion.p>
        </div>
      </motion.footer>
    </main>
  );
}
