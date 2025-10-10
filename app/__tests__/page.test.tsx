import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Home from '../page'

describe('Home Page', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('Navigation', () => {
    it('should render navigation bar', () => {
      render(<Home />)
      expect(screen.getByText('딩코딩코')).toBeInTheDocument()
    })

    it('should render navigation links', () => {
      render(<Home />)
      expect(screen.getByText('홈')).toBeInTheDocument()
      expect(screen.getByText('영상')).toBeInTheDocument()
      expect(screen.getByText('소개')).toBeInTheDocument()
      expect(screen.getByText('연락')).toBeInTheDocument()
    })

    it('should render game controller emoji in logo', () => {
      render(<Home />)
      const emojis = screen.getAllByText('🎮')
      expect(emojis.length).toBeGreaterThan(0)
    })

    it('should have subscribe button in desktop nav', () => {
      render(<Home />)
      const subscribeButtons = screen.getAllByText('구독하기')
      expect(subscribeButtons.length).toBeGreaterThan(0)
    })
  })

  describe('Mobile Menu', () => {
    it('should have mobile menu toggle button', () => {
      render(<Home />)
      const menuButton = screen.getByRole('button', { name: /toggle mobile menu/i })
      expect(menuButton).toBeInTheDocument()
    })

    it('should toggle mobile menu on click', async () => {
      const user = userEvent.setup()
      render(<Home />)
      const menuButton = screen.getByRole('button', { name: /toggle mobile menu/i })
      
      await user.click(menuButton)
      
      // Mobile menu should open
      await waitFor(() => {
        // Menu items should be visible (checking for at least the navigation items)
        expect(screen.getAllByText('홈').length).toBeGreaterThan(1)
      })
    })
  })

  describe('Hero Section', () => {
    it('should render main title', () => {
      render(<Home />)
      expect(screen.getByText('딩코딩코')).toBeInTheDocument()
    })

    it('should render tagline', () => {
      render(<Home />)
      expect(screen.getByText('코딩의 재미를 전하는 유튜버 🚀')).toBeInTheDocument()
    })

    it('should render description', () => {
      render(<Home />)
      expect(screen.getByText(/프로그래밍 튜토리얼부터 실전 프로젝트까지/)).toBeInTheDocument()
      expect(screen.getByText(/함께 코딩의 즐거움을 나눠요!/)).toBeInTheDocument()
    })

    it('should have CTA buttons', () => {
      render(<Home />)
      expect(screen.getByText('최신 영상 보기')).toBeInTheDocument()
      expect(screen.getByText('채널 소개')).toBeInTheDocument()
    })

    it('should have game controller emoji in hero', () => {
      render(<Home />)
      const emojis = screen.getAllByText('🎮')
      expect(emojis.length).toBeGreaterThan(0)
    })
  })

  describe('Stats Section', () => {
    it('should display subscriber count', () => {
      render(<Home />)
      expect(screen.getByText('100K+')).toBeInTheDocument()
      expect(screen.getByText('구독자')).toBeInTheDocument()
    })

    it('should display video count', () => {
      render(<Home />)
      expect(screen.getByText('500+')).toBeInTheDocument()
      expect(screen.getByText('업로드 영상')).toBeInTheDocument()
    })

    it('should display total views', () => {
      render(<Home />)
      expect(screen.getByText('10M+')).toBeInTheDocument()
      expect(screen.getByText('총 조회수')).toBeInTheDocument()
    })

    it('should have three stat cards', () => {
      render(<Home />)
      expect(screen.getByText('구독자')).toBeInTheDocument()
      expect(screen.getByText('업로드 영상')).toBeInTheDocument()
      expect(screen.getByText('총 조회수')).toBeInTheDocument()
    })
  })

  describe('Popular Videos Section', () => {
    it('should render popular videos heading', () => {
      render(<Home />)
      expect(screen.getByText('인기 영상')).toBeInTheDocument()
    })

    it('should render popular videos subtitle', () => {
      render(<Home />)
      expect(screen.getByText('가장 사랑받는 영상들을 만나보세요')).toBeInTheDocument()
    })

    it('should display video cards', () => {
      render(<Home />)
      expect(screen.getByText('Next.js 14 완벽 가이드')).toBeInTheDocument()
      expect(screen.getByText('React 실전 프로젝트')).toBeInTheDocument()
      expect(screen.getByText('TypeScript 마스터하기')).toBeInTheDocument()
    })

    it('should display view counts', () => {
      render(<Home />)
      expect(screen.getByText('조회수 50K')).toBeInTheDocument()
      expect(screen.getByText('조회수 45K')).toBeInTheDocument()
    })

    it('should display video thumbnails', () => {
      render(<Home />)
      expect(screen.getByText('🎯')).toBeInTheDocument()
      expect(screen.getByText('⚛️')).toBeInTheDocument()
      expect(screen.getByText('📘')).toBeInTheDocument()
      expect(screen.getByText('🎨')).toBeInTheDocument()
    })
  })

  describe('About Section', () => {
    it('should render about section heading', () => {
      render(<Home />)
      expect(screen.getByText('채널 소개')).toBeInTheDocument()
    })

    it('should render about section subtitle', () => {
      render(<Home />)
      expect(screen.getByText('딩코딩코를 소개합니다')).toBeInTheDocument()
    })

    it('should display greeting message', () => {
      render(<Home />)
      expect(screen.getByText('안녕하세요, 딩코딩코입니다!')).toBeInTheDocument()
    })

    it('should display description', () => {
      render(<Home />)
      expect(screen.getByText(/프로그래밍의 재미와 실용성을 함께 전달하는/)).toBeInTheDocument()
    })

    it('should display tech stack tags', () => {
      render(<Home />)
      expect(screen.getByText('React')).toBeInTheDocument()
      expect(screen.getByText('Next.js')).toBeInTheDocument()
      expect(screen.getByText('TypeScript')).toBeInTheDocument()
      expect(screen.getByText('Node.js')).toBeInTheDocument()
      expect(screen.getByText('Python')).toBeInTheDocument()
    })

    it('should display about cards', () => {
      render(<Home />)
      expect(screen.getByText('교육 콘텐츠')).toBeInTheDocument()
      expect(screen.getByText('실전 프로젝트')).toBeInTheDocument()
    })

    it('should have graduation cap emoji', () => {
      render(<Home />)
      expect(screen.getByText('🎓')).toBeInTheDocument()
    })

    it('should have laptop emoji', () => {
      render(<Home />)
      expect(screen.getByText('💻')).toBeInTheDocument()
    })
  })

  describe('Contact Section', () => {
    it('should render contact heading', () => {
      render(<Home />)
      expect(screen.getByText('함께 하고 싶으신가요?')).toBeInTheDocument()
    })

    it('should render contact subtitle', () => {
      render(<Home />)
      expect(screen.getByText('구독과 좋아요로 응원해주세요!')).toBeInTheDocument()
    })

    it('should have social media links', () => {
      render(<Home />)
      expect(screen.getByText('YouTube')).toBeInTheDocument()
      expect(screen.getByText('GitHub')).toBeInTheDocument()
      expect(screen.getByText('Twitter')).toBeInTheDocument()
    })

    it('should have correct link targets', () => {
      render(<Home />)
      const youtubeLink = screen.getByText('YouTube').closest('a')
      expect(youtubeLink).toHaveAttribute('href', 'https://youtube.com')
      expect(youtubeLink).toHaveAttribute('target', '_blank')
    })

    it('should have social emojis', () => {
      render(<Home />)
      expect(screen.getByText('📺')).toBeInTheDocument()
      expect(screen.getByText('💻')).toBeInTheDocument()
      expect(screen.getByText('🐦')).toBeInTheDocument()
    })
  })

  describe('Footer', () => {
    it('should render copyright notice', () => {
      render(<Home />)
      expect(screen.getByText('© 2024 딩코딩코. All rights reserved.')).toBeInTheDocument()
    })

    it('should render footer message', () => {
      render(<Home />)
      expect(screen.getByText('코딩의 즐거움을 함께 나눠요! 🚀')).toBeInTheDocument()
    })
  })

  describe('Integrated Components', () => {
    it('should render SubscriberCounter component', () => {
      render(<Home />)
      expect(screen.getByText('실시간 구독자 수')).toBeInTheDocument()
    })

    it('should render LatestVideos component', () => {
      render(<Home />)
      expect(screen.getByText('최신 영상')).toBeInTheDocument()
    })

    it('should render Guestbook component', () => {
      render(<Home />)
      expect(screen.getByText('팬 방명록 💌')).toBeInTheDocument()
    })
  })

  describe('Navigation Anchors', () => {
    it('should have anchor links with correct hrefs', () => {
      render(<Home />)
      const homeLink = screen.getAllByText('홈')[0].closest('a')
      expect(homeLink).toHaveAttribute('href', '#home')
    })

    it('should have all section anchors', () => {
      const { container } = render(<Home />)
      expect(container.querySelector('#home')).toBeInTheDocument()
      expect(container.querySelector('#videos')).toBeInTheDocument()
      expect(container.querySelector('#about')).toBeInTheDocument()
      expect(container.querySelector('#contact')).toBeInTheDocument()
    })
  })

  describe('Accessibility', () => {
    it('should have main landmark', () => {
      render(<Home />)
      const main = screen.getByRole('main')
      expect(main).toBeInTheDocument()
    })

    it('should have navigation landmark', () => {
      render(<Home />)
      const nav = screen.getByRole('navigation')
      expect(nav).toBeInTheDocument()
    })

    it('should have proper heading hierarchy', () => {
      render(<Home />)
      const h1 = screen.getByRole('heading', { level: 1 })
      expect(h1).toBeInTheDocument()
    })

    it('should have accessible external links', () => {
      render(<Home />)
      const externalLinks = screen.getAllByRole('link', { name: /youtube|github|twitter/i })
      externalLinks.forEach(link => {
        if (link.getAttribute('target') === '_blank') {
          expect(link).toHaveAttribute('rel', 'noopener noreferrer')
        }
      })
    })
  })

  describe('Responsive Design Elements', () => {
    it('should have mobile menu button', () => {
      render(<Home />)
      const menuButton = screen.getByRole('button', { name: /toggle mobile menu/i })
      expect(menuButton).toBeInTheDocument()
    })

    it('should have responsive layout classes', () => {
      const { container } = render(<Home />)
      const sections = container.querySelectorAll('section')
      expect(sections.length).toBeGreaterThan(0)
    })
  })

  describe('Edge Cases', () => {
    it('should render without errors', () => {
      expect(() => render(<Home />)).not.toThrow()
    })

    it('should handle component initialization', () => {
      render(<Home />)
      expect(screen.getByText('딩코딩코')).toBeInTheDocument()
    })

    it('should maintain state after render', () => {
      const { rerender } = render(<Home />)
      rerender(<Home />)
      expect(screen.getByText('딩코딩코')).toBeInTheDocument()
    })
  })
})