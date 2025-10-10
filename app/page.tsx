import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-dark via-gray-900 to-dark">
      {/* Navigation */}
      <nav className="fixed w-full bg-dark/90 backdrop-blur-sm z-50 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-primary">딩코딩코</span>
              <span className="text-secondary">🎮</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-300 hover:text-primary transition-colors">홈</a>
              <a href="#videos" className="text-gray-300 hover:text-primary transition-colors">영상</a>
              <a href="#about" className="text-gray-300 hover:text-primary transition-colors">소개</a>
              <a href="#contact" className="text-gray-300 hover:text-primary transition-colors">연락</a>
            </div>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
            >
              구독하기
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8 flex justify-center">
            <div className="w-32 h-32 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-6xl animate-bounce">
              🎮
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-pulse">
            딩코딩코
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8">
            코딩의 재미를 전하는 유튜버 🚀
          </p>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-12">
            프로그래밍 튜토리얼부터 실전 프로젝트까지,<br />
            함께 코딩의 즐거움을 나눠요!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#videos"
              className="bg-primary hover:bg-red-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105"
            >
              최신 영상 보기
            </a>
            <a
              href="#about"
              className="bg-gray-800 hover:bg-gray-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105"
            >
              채널 소개
            </a>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-dark/50 p-8 rounded-xl border border-gray-800 hover:border-primary transition-colors">
              <div className="text-4xl font-bold text-primary mb-2">100K+</div>
              <div className="text-gray-400">구독자</div>
            </div>
            <div className="bg-dark/50 p-8 rounded-xl border border-gray-800 hover:border-secondary transition-colors">
              <div className="text-4xl font-bold text-secondary mb-2">500+</div>
              <div className="text-gray-400">업로드 영상</div>
            </div>
            <div className="bg-dark/50 p-8 rounded-xl border border-gray-800 hover:border-primary transition-colors">
              <div className="text-4xl font-bold text-primary mb-2">10M+</div>
              <div className="text-gray-400">총 조회수</div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Videos Section */}
      <section id="videos" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4 text-white">인기 영상</h2>
          <p className="text-center text-gray-400 mb-12">가장 사랑받는 영상들을 만나보세요</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Next.js 14 완벽 가이드",
                views: "50K",
                thumbnail: "🎯"
              },
              {
                title: "React 실전 프로젝트",
                views: "45K",
                thumbnail: "⚛️"
              },
              {
                title: "TypeScript 마스터하기",
                views: "40K",
                thumbnail: "📘"
              },
              {
                title: "Tailwind CSS 디자인",
                views: "38K",
                thumbnail: "🎨"
              },
              {
                title: "풀스택 개발 로드맵",
                views: "55K",
                thumbnail: "🗺️"
              },
              {
                title: "코딩 테스트 정복",
                views: "60K",
                thumbnail: "💪"
              }
            ].map((video, index) => (
              <div
                key={index}
                className="bg-gray-900 rounded-xl overflow-hidden hover:transform hover:scale-105 transition-all duration-300 cursor-pointer border border-gray-800 hover:border-primary"
              >
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-6xl">
                  {video.thumbnail}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-2">{video.title}</h3>
                  <div className="flex items-center justify-between text-gray-400 text-sm">
                    <span>조회수 {video.views}</span>
                    <span>📺</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-gray-900/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4 text-white">채널 소개</h2>
          <p className="text-center text-gray-400 mb-12">딩코딩코를 소개합니다</p>

          <div className="bg-dark/50 rounded-2xl p-8 border border-gray-800">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="w-40 h-40 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-7xl flex-shrink-0">
                🎮
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white mb-4">안녕하세요, 딩코딩코입니다!</h3>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  프로그래밍의 재미와 실용성을 함께 전달하는 코딩 유튜버입니다.
                  초보자도 쉽게 따라할 수 있는 튜토리얼부터 실전 프로젝트까지,
                  다양한 콘텐츠로 여러분의 개발 여정을 함께합니다.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm">React</span>
                  <span className="bg-secondary/20 text-secondary px-3 py-1 rounded-full text-sm">Next.js</span>
                  <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm">TypeScript</span>
                  <span className="bg-secondary/20 text-secondary px-3 py-1 rounded-full text-sm">Node.js</span>
                  <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm">Python</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="bg-dark/50 p-6 rounded-xl border border-gray-800">
              <div className="text-3xl mb-3">🎓</div>
              <h4 className="text-xl font-semibold text-white mb-2">교육 콘텐츠</h4>
              <p className="text-gray-400">체계적인 커리큘럼으로 기초부터 실전까지</p>
            </div>
            <div className="bg-dark/50 p-6 rounded-xl border border-gray-800">
              <div className="text-3xl mb-3">💻</div>
              <h4 className="text-xl font-semibold text-white mb-2">실전 프로젝트</h4>
              <p className="text-gray-400">실무에서 바로 쓸 수 있는 프로젝트 개발</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4 text-white">함께 하고 싶으신가요?</h2>
          <p className="text-gray-400 mb-8">구독과 좋아요로 응원해주세요!</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary hover:bg-red-600 text-white px-8 py-4 rounded-lg font-semibold transition-all transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <span>YouTube</span>
              <span>📺</span>
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-800 hover:bg-gray-700 text-white px-8 py-4 rounded-lg font-semibold transition-all transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <span>GitHub</span>
              <span>💻</span>
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-secondary hover:bg-cyan-500 text-white px-8 py-4 rounded-lg font-semibold transition-all transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <span>Twitter</span>
              <span>🐦</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark border-t border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-400">
          <p className="mb-2">© 2024 딩코딩코. All rights reserved.</p>
          <p className="text-sm">코딩의 즐거움을 함께 나눠요! 🚀</p>
        </div>
      </footer>
    </main>
  );
}
