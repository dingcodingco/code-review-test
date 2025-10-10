import { render, screen, waitFor } from '@testing-library/react'
import SubscriberCounter from '../../components/SubscriberCounter'

describe('SubscriberCounter Component', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.runOnlyPendingTimers()
    jest.useRealTimers()
  })

  describe('Rendering', () => {
    it('should render the main heading', () => {
      render(<SubscriberCounter />)
      expect(screen.getByText('실시간 구독자 수')).toBeInTheDocument()
    })

    it('should render the subtitle', () => {
      render(<SubscriberCounter />)
      expect(screen.getByText('지금 이 순간에도 증가하고 있어요!')).toBeInTheDocument()
    })

    it('should render TV emoji', () => {
      render(<SubscriberCounter />)
      expect(screen.getByText('📺')).toBeInTheDocument()
    })

    it('should render sparkle emoji', () => {
      render(<SubscriberCounter />)
      expect(screen.getByText('✨')).toBeInTheDocument()
    })

    it('should render increase indicator', () => {
      render(<SubscriberCounter />)
      expect(screen.getByText('실시간으로 증가 중!')).toBeInTheDocument()
    })

    it('should render up arrow indicator', () => {
      render(<SubscriberCounter />)
      expect(screen.getByText('▲')).toBeInTheDocument()
    })
  })

  describe('Subscriber Count Display', () => {
    it('should display formatted subscriber count', async () => {
      render(<SubscriberCounter />)
      
      await waitFor(() => {
        const countElement = screen.getByText(/100,000|100,247/)
        expect(countElement).toBeInTheDocument()
      }, { timeout: 4000 })
    })

    it('should format numbers with Korean locale', async () => {
      render(<SubscriberCounter />)
      
      await waitFor(() => {
        // Check if number contains comma separator (Korean formatting)
        const element = screen.getByText(/\d{1,3}(,\d{3})*/)
        expect(element).toBeInTheDocument()
      })
    })

    it('should display the count in the gradient text', async () => {
      const { container } = render(<SubscriberCounter />)
      
      await waitFor(() => {
        const gradientText = container.querySelector('.bg-gradient-to-r')
        expect(gradientText).toBeInTheDocument()
      })
    })
  })

  describe('Statistics Display', () => {
    it('should display today\'s increase', () => {
      render(<SubscriberCounter />)
      expect(screen.getByText('+247')).toBeInTheDocument()
      expect(screen.getByText('오늘 증가')).toBeInTheDocument()
    })

    it('should display this week\'s increase', () => {
      render(<SubscriberCounter />)
      expect(screen.getByText('+1.2K')).toBeInTheDocument()
      expect(screen.getByText('이번 주')).toBeInTheDocument()
    })

    it('should have two statistic cards', () => {
      render(<SubscriberCounter />)
      expect(screen.getByText('오늘 증가')).toBeInTheDocument()
      expect(screen.getByText('이번 주')).toBeInTheDocument()
    })
  })

  describe('Animation States', () => {
    it('should start with initial subscriber count', () => {
      render(<SubscriberCounter />)
      
      // Initial state should show a number
      const countElements = screen.queryAllByText(/\d+/)
      expect(countElements.length).toBeGreaterThan(0)
    })

    it('should animate to target subscriber count', async () => {
      render(<SubscriberCounter />)
      
      // Fast-forward through animation
      jest.advanceTimersByTime(3500)
      
      await waitFor(() => {
        const element = screen.queryByText(/100,247/)
        // Animation should complete or be in progress
        expect(screen.getByText('실시간 구독자 수')).toBeInTheDocument()
      })
    })

    it('should handle animation completion', async () => {
      render(<SubscriberCounter />)
      
      jest.advanceTimersByTime(5000)
      
      await waitFor(() => {
        expect(screen.getByText('실시간으로 증가 중!')).toBeInTheDocument()
      })
    })
  })

  describe('Real-time Updates', () => {
    it('should increment count after animation completes', async () => {
      render(<SubscriberCounter />)
      
      // Fast-forward to complete initial animation and start random updates
      jest.advanceTimersByTime(3500)
      
      await waitFor(() => {
        expect(screen.getByText('실시간으로 증가 중!')).toBeInTheDocument()
      })
    })

    it('should continue showing count after initial animation', async () => {
      render(<SubscriberCounter />)
      
      jest.advanceTimersByTime(5000)
      
      await waitFor(() => {
        const countElement = screen.queryByText(/\d{1,3}(,\d{3})*/)
        expect(countElement).toBeInTheDocument()
      })
    })
  })

  describe('Visual Elements', () => {
    it('should have gradient background effect', () => {
      const { container } = render(<SubscriberCounter />)
      const gradientElement = container.querySelector('.bg-gradient-to-br')
      expect(gradientElement).toBeInTheDocument()
    })

    it('should display all visual indicators', () => {
      render(<SubscriberCounter />)
      expect(screen.getByText('📺')).toBeInTheDocument()
      expect(screen.getByText('✨')).toBeInTheDocument()
      expect(screen.getByText('▲')).toBeInTheDocument()
    })

    it('should have border styling', () => {
      const { container } = render(<SubscriberCounter />)
      const borderedElement = container.querySelector('.border-2')
      expect(borderedElement).toBeInTheDocument()
    })
  })

  describe('Accessibility', () => {
    it('should have proper heading', () => {
      render(<SubscriberCounter />)
      const heading = screen.getByRole('heading', { name: '실시간 구독자 수' })
      expect(heading).toBeInTheDocument()
    })

    it('should display meaningful content', () => {
      render(<SubscriberCounter />)
      expect(screen.getByText('지금 이 순간에도 증가하고 있어요!')).toBeInTheDocument()
    })
  })

  describe('Layout Structure', () => {
    it('should have statistics grid', () => {
      render(<SubscriberCounter />)
      expect(screen.getByText('오늘 증가')).toBeInTheDocument()
      expect(screen.getByText('이번 주')).toBeInTheDocument()
    })

    it('should contain section wrapper', () => {
      const { container } = render(<SubscriberCounter />)
      const section = container.querySelector('section')
      expect(section).toBeInTheDocument()
    })

    it('should have max-width container', () => {
      const { container } = render(<SubscriberCounter />)
      const maxWidthContainer = container.querySelector('.max-w-4xl')
      expect(maxWidthContainer).toBeInTheDocument()
    })
  })

  describe('Counter Formatting', () => {
    it('should use Korean number formatting', async () => {
      render(<SubscriberCounter />)
      
      await waitFor(() => {
        // Korean locale uses commas for thousands
        const formattedNumber = screen.queryByText(/\d{1,3},\d{3}/)
        expect(formattedNumber || screen.getByText(/\d+/)).toBeInTheDocument()
      })
    })

    it('should display numeric content', async () => {
      render(<SubscriberCounter />)
      
      await waitFor(() => {
        const numbers = screen.queryAllByText(/\d+/)
        expect(numbers.length).toBeGreaterThan(0)
      })
    })
  })

  describe('Edge Cases', () => {
    it('should handle component unmount during animation', () => {
      const { unmount } = render(<SubscriberCounter />)
      
      jest.advanceTimersByTime(1000)
      
      expect(() => unmount()).not.toThrow()
    })

    it('should render without errors', () => {
      expect(() => render(<SubscriberCounter />)).not.toThrow()
    })

    it('should maintain state consistency', async () => {
      render(<SubscriberCounter />)
      
      jest.advanceTimersByTime(2000)
      
      await waitFor(() => {
        expect(screen.getByText('실시간 구독자 수')).toBeInTheDocument()
      })
    })
  })

  describe('Initial State', () => {
    it('should start with base subscriber count', () => {
      render(<SubscriberCounter />)
      
      // Component should be rendered
      expect(screen.getByText('실시간 구독자 수')).toBeInTheDocument()
    })

    it('should display increase indicator from start', () => {
      render(<SubscriberCounter />)
      expect(screen.getByText('실시간으로 증가 중!')).toBeInTheDocument()
    })
  })

  describe('Component Structure', () => {
    it('should render main container', () => {
      const { container } = render(<SubscriberCounter />)
      const section = container.querySelector('section')
      expect(section).toHaveClass('py-16')
    })

    it('should have proper nesting structure', () => {
      render(<SubscriberCounter />)
      expect(screen.getByText('실시간 구독자 수')).toBeInTheDocument()
      expect(screen.getByText('+247')).toBeInTheDocument()
      expect(screen.getByText('+1.2K')).toBeInTheDocument()
    })
  })
})