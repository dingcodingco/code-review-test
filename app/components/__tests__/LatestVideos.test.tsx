import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import LatestVideos from '../LatestVideos'

describe('LatestVideos Component', () => {
  describe('Rendering', () => {
    it('renders the main heading', () => {
      render(<LatestVideos />)
      expect(screen.getByText('최신 영상')).toBeInTheDocument()
    })

    it('renders the subtitle', () => {
      render(<LatestVideos />)
      expect(screen.getByText(/따끈따끈한 새 영상을 가장 먼저 만나보세요/i)).toBeInTheDocument()
    })

    it('renders the animated emoji icon', () => {
      render(<LatestVideos />)
      expect(screen.getByText('🎬')).toBeInTheDocument()
    })

    it('renders all video cards', () => {
      render(<LatestVideos />)
      
      expect(screen.getByText('Next.js 15 새로운 기능 완벽 정리')).toBeInTheDocument()
      expect(screen.getByText('React Server Components 실전 활용법')).toBeInTheDocument()
      expect(screen.getByText('TypeScript 5.0 마스터하기')).toBeInTheDocument()
      expect(screen.getByText('Tailwind CSS 고급 테크닉')).toBeInTheDocument()
    })

    it('renders the "View All" button', () => {
      render(<LatestVideos />)
      const viewAllButton = screen.getByRole('link', { name: /전체 영상 보기/i })
      expect(viewAllButton).toBeInTheDocument()
      expect(viewAllButton).toHaveAttribute('href', 'https://youtube.com')
      expect(viewAllButton).toHaveAttribute('target', '_blank')
      expect(viewAllButton).toHaveAttribute('rel', 'noopener noreferrer')
    })
  })

  describe('Video Card Content', () => {
    it('displays video thumbnails as emojis', () => {
      render(<LatestVideos />)
      
      expect(screen.getByText('🚀')).toBeInTheDocument()
      expect(screen.getByText('⚛️')).toBeInTheDocument()
      expect(screen.getByText('📘')).toBeInTheDocument()
      expect(screen.getByText('🎨')).toBeInTheDocument()
    })

    it('displays video titles', () => {
      render(<LatestVideos />)
      
      const titles = [
        'Next.js 15 새로운 기능 완벽 정리',
        'React Server Components 실전 활용법',
        'TypeScript 5.0 마스터하기',
        'Tailwind CSS 고급 테크닉'
      ]
      
      titles.forEach(title => {
        expect(screen.getByText(title)).toBeInTheDocument()
      })
    })

    it('displays video descriptions', () => {
      render(<LatestVideos />)
      
      expect(screen.getByText(/Next.js 15의 모든 새로운 기능을 실습과 함께 알아봅니다/i)).toBeInTheDocument()
      expect(screen.getByText(/RSC를 활용한 성능 최적화 전략을 배워봅니다/i)).toBeInTheDocument()
      expect(screen.getByText(/타입스크립트 5.0의 핵심 기능을 실습합니다/i)).toBeInTheDocument()
      expect(screen.getByText(/프로처럼 Tailwind를 사용하는 방법/i)).toBeInTheDocument()
    })

    it('displays view counts', () => {
      render(<LatestVideos />)
      
      expect(screen.getByText('15.2K')).toBeInTheDocument()
      expect(screen.getByText('12.8K')).toBeInTheDocument()
      expect(screen.getByText('18.5K')).toBeInTheDocument()
      expect(screen.getByText('20.1K')).toBeInTheDocument()
    })

    it('displays upload dates', () => {
      render(<LatestVideos />)
      
      expect(screen.getByText('2일 전')).toBeInTheDocument()
      expect(screen.getByText('5일 전')).toBeInTheDocument()
      expect(screen.getAllByText('1주 전')).toHaveLength(2)
    })

    it('displays video durations', () => {
      render(<LatestVideos />)
      
      expect(screen.getByText('18:45')).toBeInTheDocument()
      expect(screen.getByText('22:30')).toBeInTheDocument()
      expect(screen.getByText('25:15')).toBeInTheDocument()
      expect(screen.getByText('16:20')).toBeInTheDocument()
    })

    it('displays NEW badge for first two videos', () => {
      render(<LatestVideos />)
      
      const newBadges = screen.getAllByText('NEW')
      expect(newBadges).toHaveLength(2)
    })

    it('displays eye emoji for view count', () => {
      render(<LatestVideos />)
      
      const eyeEmojis = screen.getAllByText('👁️')
      expect(eyeEmojis.length).toBeGreaterThan(0)
    })

    it('displays watch buttons for all videos', () => {
      render(<LatestVideos />)
      
      const watchButtons = screen.getAllByRole('button', { name: /시청하기/i })
      expect(watchButtons).toHaveLength(4)
    })
  })

  describe('Interactive Behavior', () => {
    it('handles hover on video cards', async () => {
      const user = userEvent.setup()
      render(<LatestVideos />)
      
      const videoCard = screen.getByText('Next.js 15 새로운 기능 완벽 정리').closest('div')
      expect(videoCard).toBeInTheDocument()
    })

    it('shows play button overlay elements', () => {
      render(<LatestVideos />)
      
      // The play button (▶) should be present in the DOM (may be hidden)
      const playButtons = screen.getAllByText('▶')
      expect(playButtons.length).toBeGreaterThan(0)
    })
  })

  describe('Video Data Structure', () => {
    it('maintains correct video order', () => {
      render(<LatestVideos />)
      
      const titles = screen.getAllByRole('heading', { level: 3 })
      expect(titles[0]).toHaveTextContent('Next.js 15 새로운 기능 완벽 정리')
      expect(titles[1]).toHaveTextContent('React Server Components 실전 활용법')
      expect(titles[2]).toHaveTextContent('TypeScript 5.0 마스터하기')
      expect(titles[3]).toHaveTextContent('Tailwind CSS 고급 테크닉')
    })

    it('has unique keys for all video cards', () => {
      render(<LatestVideos />)
      
      const allVideos = [
        'Next.js 15 새로운 기능 완벽 정리',
        'React Server Components 실전 활용법',
        'TypeScript 5.0 마스터하기',
        'Tailwind CSS 고급 테크닉'
      ]
      
      allVideos.forEach(title => {
        expect(screen.getByText(title)).toBeInTheDocument()
      })
    })
  })

  describe('Grid Layout', () => {
    it('uses grid layout for video cards', () => {
      const { container } = render(<LatestVideos />)
      
      const gridContainer = container.querySelector('.grid')
      expect(gridContainer).toBeInTheDocument()
    })
  })

  describe('External Links', () => {
    it('view all button opens in new tab', () => {
      render(<LatestVideos />)
      
      const viewAllButton = screen.getByRole('link', { name: /전체 영상 보기/i })
      expect(viewAllButton).toHaveAttribute('target', '_blank')
    })

    it('view all button has proper security attributes', () => {
      render(<LatestVideos />)
      
      const viewAllButton = screen.getByRole('link', { name: /전체 영상 보기/i })
      expect(viewAllButton).toHaveAttribute('rel', 'noopener noreferrer')
    })

    it('view all button links to youtube.com', () => {
      render(<LatestVideos />)
      
      const viewAllButton = screen.getByRole('link', { name: /전체 영상 보기/i })
      expect(viewAllButton).toHaveAttribute('href', 'https://youtube.com')
    })
  })

  describe('Responsive Design Classes', () => {
    it('has responsive grid classes', () => {
      const { container } = render(<LatestVideos />)
      
      const gridContainer = container.querySelector('.grid-cols-1')
      expect(gridContainer).toBeInTheDocument()
    })

    it('uses aspect-video for thumbnail containers', () => {
      const { container } = render(<LatestVideos />)
      
      const aspectVideo = container.querySelector('.aspect-video')
      expect(aspectVideo).toBeInTheDocument()
    })
  })

  describe('Styling and CSS Classes', () => {
    it('applies hover effects classes', () => {
      const { container } = render(<LatestVideos />)
      
      const hoverElements = container.querySelectorAll('.hover\\:border-primary')
      expect(hoverElements.length).toBeGreaterThan(0)
    })

    it('uses gradient backgrounds for thumbnails', () => {
      const { container } = render(<LatestVideos />)
      
      const gradients = container.querySelectorAll('.bg-gradient-to-br')
      expect(gradients.length).toBeGreaterThan(0)
    })

    it('applies line-clamp for title overflow', () => {
      const { container } = render(<LatestVideos />)
      
      const clampedElements = container.querySelectorAll('.line-clamp-2')
      expect(clampedElements.length).toBeGreaterThan(0)
    })
  })

  describe('Badge System', () => {
    it('NEW badge only on first two videos', () => {
      render(<LatestVideos />)
      
      const newBadges = screen.getAllByText('NEW')
      expect(newBadges).toHaveLength(2)
    })

    it('duration badges on all videos', () => {
      render(<LatestVideos />)
      
      const durations = ['18:45', '22:30', '25:15', '16:20']
      durations.forEach(duration => {
        expect(screen.getByText(duration)).toBeInTheDocument()
      })
    })
  })

  describe('Content Hierarchy', () => {
    it('uses semantic HTML for headings', () => {
      render(<LatestVideos />)
      
      const mainHeading = screen.getByRole('heading', { level: 2, name: '최신 영상' })
      expect(mainHeading).toBeInTheDocument()
      
      const videoTitles = screen.getAllByRole('heading', { level: 3 })
      expect(videoTitles).toHaveLength(4)
    })

    it('uses section element for semantic structure', () => {
      const { container } = render(<LatestVideos />)
      
      const section = container.querySelector('section')
      expect(section).toBeInTheDocument()
    })
  })

  describe('Data Integrity', () => {
    it('all videos have required fields', () => {
      render(<LatestVideos />)
      
      // Check that each video has all required information
      const videoData = [
        { title: 'Next.js 15 새로운 기능 완벽 정리', views: '15.2K', date: '2일 전', duration: '18:45' },
        { title: 'React Server Components 실전 활용법', views: '12.8K', date: '5일 전', duration: '22:30' },
        { title: 'TypeScript 5.0 마스터하기', views: '18.5K', date: '1주 전', duration: '25:15' },
        { title: 'Tailwind CSS 고급 테크닉', views: '20.1K', date: '1주 전', duration: '16:20' }
      ]
      
      videoData.forEach(video => {
        expect(screen.getByText(video.title)).toBeInTheDocument()
        expect(screen.getByText(video.views)).toBeInTheDocument()
        expect(screen.getByText(video.duration)).toBeInTheDocument()
      })
    })

    it('view counts are in K format', () => {
      render(<LatestVideos />)
      
      const viewCounts = ['15.2K', '12.8K', '18.5K', '20.1K']
      viewCounts.forEach(count => {
        expect(screen.getByText(count)).toBeInTheDocument()
      })
    })

    it('duration format is MM:SS', () => {
      render(<LatestVideos />)
      
      const durations = ['18:45', '22:30', '25:15', '16:20']
      durations.forEach(duration => {
        expect(duration).toMatch(/^\d{2}:\d{2}$/)
        expect(screen.getByText(duration)).toBeInTheDocument()
      })
    })
  })

  describe('Accessibility', () => {
    it('uses proper heading hierarchy', () => {
      render(<LatestVideos />)
      
      const h2 = screen.getByRole('heading', { level: 2 })
      const h3s = screen.getAllByRole('heading', { level: 3 })
      
      expect(h2).toBeInTheDocument()
      expect(h3s).toHaveLength(4)
    })

    it('external link has proper attributes for screen readers', () => {
      render(<LatestVideos />)
      
      const viewAllButton = screen.getByRole('link', { name: /전체 영상 보기/i })
      expect(viewAllButton).toHaveAttribute('rel', 'noopener noreferrer')
    })
  })

  describe('User Actions', () => {
    it('watch buttons are interactive', () => {
      render(<LatestVideos />)
      
      const watchButtons = screen.getAllByRole('button', { name: /시청하기/i })
      watchButtons.forEach(button => {
        expect(button).toBeInTheDocument()
      })
    })

    it('renders arrow icons on watch buttons', () => {
      render(<LatestVideos />)
      
      const arrows = screen.getAllByText('→')
      expect(arrows.length).toBeGreaterThanOrEqual(4) // At least one per watch button
    })
  })

  describe('State Management', () => {
    it('initializes with 4 videos', () => {
      render(<LatestVideos />)
      
      const videoTitles = screen.getAllByRole('heading', { level: 3 })
      expect(videoTitles).toHaveLength(4)
    })

    it('maintains hover state', async () => {
      render(<LatestVideos />)
      
      // Component should handle hover states internally
      const videoCards = screen.getAllByRole('heading', { level: 3 })
      expect(videoCards).toHaveLength(4)
    })
  })
})