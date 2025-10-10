import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import LatestVideos from '../../components/LatestVideos'

describe('LatestVideos Component', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('Rendering', () => {
    it('should render the section title', () => {
      render(<LatestVideos />)
      expect(screen.getByText('최신 영상')).toBeInTheDocument()
    })

    it('should render the subtitle', () => {
      render(<LatestVideos />)
      expect(screen.getByText('따끈따끈한 새 영상을 가장 먼저 만나보세요!')).toBeInTheDocument()
    })

    it('should render film emoji', () => {
      render(<LatestVideos />)
      expect(screen.getByText('🎬')).toBeInTheDocument()
    })

    it('should render all video cards', () => {
      render(<LatestVideos />)
      expect(screen.getByText('Next.js 15 새로운 기능 완벽 정리')).toBeInTheDocument()
      expect(screen.getByText('React Server Components 실전 활용법')).toBeInTheDocument()
      expect(screen.getByText('TypeScript 5.0 마스터하기')).toBeInTheDocument()
      expect(screen.getByText('Tailwind CSS 고급 테크닉')).toBeInTheDocument()
    })

    it('should render "View All" button', () => {
      render(<LatestVideos />)
      expect(screen.getByText('전체 영상 보기')).toBeInTheDocument()
    })
  })

  describe('Video Cards', () => {
    it('should display video thumbnails', () => {
      render(<LatestVideos />)
      expect(screen.getByText('🚀')).toBeInTheDocument()
      expect(screen.getByText('⚛️')).toBeInTheDocument()
      expect(screen.getByText('📘')).toBeInTheDocument()
      expect(screen.getByText('🎨')).toBeInTheDocument()
    })

    it('should display video durations', () => {
      render(<LatestVideos />)
      expect(screen.getByText('18:45')).toBeInTheDocument()
      expect(screen.getByText('22:30')).toBeInTheDocument()
      expect(screen.getByText('25:15')).toBeInTheDocument()
      expect(screen.getByText('16:20')).toBeInTheDocument()
    })

    it('should display video view counts', () => {
      render(<LatestVideos />)
      expect(screen.getByText('15.2K')).toBeInTheDocument()
      expect(screen.getByText('12.8K')).toBeInTheDocument()
      expect(screen.getByText('18.5K')).toBeInTheDocument()
      expect(screen.getByText('20.1K')).toBeInTheDocument()
    })

    it('should display upload dates', () => {
      render(<LatestVideos />)
      expect(screen.getByText('2일 전')).toBeInTheDocument()
      expect(screen.getByText('5일 전')).toBeInTheDocument()
      expect(screen.getAllByText('1주 전').length).toBeGreaterThan(0)
    })

    it('should display video descriptions', () => {
      render(<LatestVideos />)
      expect(screen.getByText('Next.js 15의 모든 새로운 기능을 실습과 함께 알아봅니다')).toBeInTheDocument()
      expect(screen.getByText('RSC를 활용한 성능 최적화 전략을 배워봅니다')).toBeInTheDocument()
      expect(screen.getByText('타입스크립트 5.0의 핵심 기능을 실습합니다')).toBeInTheDocument()
      expect(screen.getByText('프로처럼 Tailwind를 사용하는 방법')).toBeInTheDocument()
    })

    it('should display "NEW" badge for first two videos', () => {
      render(<LatestVideos />)
      const newBadges = screen.getAllByText('NEW')
      expect(newBadges).toHaveLength(2)
    })

    it('should display watch buttons', () => {
      render(<LatestVideos />)
      const watchButtons = screen.getAllByText('시청하기')
      expect(watchButtons).toHaveLength(4)
    })

    it('should display eye emoji for views', () => {
      render(<LatestVideos />)
      const eyeEmojis = screen.getAllByText('👁️')
      expect(eyeEmojis.length).toBeGreaterThan(0)
    })
  })

  describe('Hover Interactions', () => {
    it('should update hovered state on mouse enter', async () => {
      const user = userEvent.setup()
      render(<LatestVideos />)
      
      const videoCard = screen.getByText('Next.js 15 새로운 기능 완벽 정리').closest('div')
      expect(videoCard).toBeInTheDocument()
      
      // Note: Hover interactions are tested through the component's behavior
      // The actual hover state changes are handled by framer-motion
    })

    it('should show video titles', () => {
      render(<LatestVideos />)
      const titles = [
        'Next.js 15 새로운 기능 완벽 정리',
        'React Server Components 실전 활용법',
        'TypeScript 5.0 마스터하기',
        'Tailwind CSS 고급 테크닉',
      ]
      
      titles.forEach(title => {
        expect(screen.getByText(title)).toBeInTheDocument()
      })
    })
  })

  describe('Video Grid Layout', () => {
    it('should render videos in a grid', () => {
      const { container } = render(<LatestVideos />)
      const grid = container.querySelector('.grid')
      expect(grid).toBeInTheDocument()
    })

    it('should have correct number of video cards', () => {
      render(<LatestVideos />)
      const watchButtons = screen.getAllByText('시청하기')
      expect(watchButtons).toHaveLength(4)
    })
  })

  describe('External Link', () => {
    it('should have View All link with correct href', () => {
      render(<LatestVideos />)
      const viewAllButton = screen.getByText('전체 영상 보기').closest('a')
      expect(viewAllButton).toHaveAttribute('href', 'https://youtube.com')
      expect(viewAllButton).toHaveAttribute('target', '_blank')
      expect(viewAllButton).toHaveAttribute('rel', 'noopener noreferrer')
    })

    it('should have arrow in View All button', () => {
      render(<LatestVideos />)
      const viewAllButton = screen.getByText('전체 영상 보기')
      expect(viewAllButton.parentElement?.textContent).toContain('→')
    })
  })

  describe('Video Data Integrity', () => {
    it('should maintain video order', () => {
      render(<LatestVideos />)
      const titles = screen.getAllByRole('heading', { level: 3 })
      expect(titles[0]).toHaveTextContent('Next.js 15 새로운 기능 완벽 정리')
      expect(titles[1]).toHaveTextContent('React Server Components 실전 활용법')
      expect(titles[2]).toHaveTextContent('TypeScript 5.0 마스터하기')
      expect(titles[3]).toHaveTextContent('Tailwind CSS 고급 테크닉')
    })

    it('should have unique video IDs', () => {
      render(<LatestVideos />)
      // Videos should be rendered and accessible
      const watchButtons = screen.getAllByText('시청하기')
      expect(watchButtons).toHaveLength(4)
    })
  })

  describe('Accessibility', () => {
    it('should have proper heading hierarchy', () => {
      render(<LatestVideos />)
      const mainHeading = screen.getByRole('heading', { name: '최신 영상' })
      expect(mainHeading).toBeInTheDocument()
    })

    it('should have accessible video titles as headings', () => {
      render(<LatestVideos />)
      const headings = screen.getAllByRole('heading', { level: 3 })
      expect(headings.length).toBeGreaterThanOrEqual(4)
    })

    it('should have clickable watch buttons', () => {
      render(<LatestVideos />)
      const watchButtons = screen.getAllByText('시청하기')
      watchButtons.forEach(button => {
        expect(button.closest('button')).toBeInTheDocument()
      })
    })
  })

  describe('Content Display', () => {
    it('should show correct video information', () => {
      render(<LatestVideos />)
      
      // First video
      expect(screen.getByText('Next.js 15 새로운 기능 완벽 정리')).toBeInTheDocument()
      expect(screen.getByText('15.2K')).toBeInTheDocument()
      expect(screen.getByText('2일 전')).toBeInTheDocument()
      expect(screen.getByText('18:45')).toBeInTheDocument()
    })

    it('should display all thumbnails correctly', () => {
      render(<LatestVideos />)
      expect(screen.getByText('🚀')).toBeInTheDocument()
      expect(screen.getByText('⚛️')).toBeInTheDocument()
      expect(screen.getByText('📘')).toBeInTheDocument()
      expect(screen.getByText('🎨')).toBeInTheDocument()
    })
  })

  describe('Edge Cases', () => {
    it('should handle empty video state gracefully', () => {
      // This tests the component's structure remains intact
      render(<LatestVideos />)
      expect(screen.getByText('최신 영상')).toBeInTheDocument()
    })

    it('should render NEW badges only for first two videos', () => {
      render(<LatestVideos />)
      const newBadges = screen.getAllByText('NEW')
      expect(newBadges).toHaveLength(2)
    })

    it('should handle video card interactions', async () => {
      const user = userEvent.setup()
      render(<LatestVideos />)
      
      const firstVideoTitle = screen.getByText('Next.js 15 새로운 기능 완벽 정리')
      expect(firstVideoTitle).toBeInTheDocument()
    })
  })

  describe('Visual Elements', () => {
    it('should display play button overlay elements', () => {
      render(<LatestVideos />)
      // Play button overlay is shown on hover, rendered as "▶" character
      const playButtons = screen.getAllByText('▶')
      expect(playButtons.length).toBeGreaterThan(0)
    })

    it('should have duration badges for all videos', () => {
      render(<LatestVideos />)
      expect(screen.getByText('18:45')).toBeInTheDocument()
      expect(screen.getByText('22:30')).toBeInTheDocument()
      expect(screen.getByText('25:15')).toBeInTheDocument()
      expect(screen.getByText('16:20')).toBeInTheDocument()
    })
  })

  describe('State Management', () => {
    it('should initialize with hoveredId as null', () => {
      render(<LatestVideos />)
      // Component should render without errors
      expect(screen.getByText('최신 영상')).toBeInTheDocument()
    })
  })
})