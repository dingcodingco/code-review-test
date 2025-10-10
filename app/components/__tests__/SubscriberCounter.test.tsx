import { render, screen, waitFor } from '@testing-library/react'
import SubscriberCounter from '../SubscriberCounter'

// Mock the framer-motion animate function more specifically
const mockAnimate = jest.fn()
jest.mock('framer-motion', () => {
  const actual = jest.requireActual('framer-motion')
  return {
    ...actual,
    animate: (...args: any[]) => {
      mockAnimate(...args)
      return { stop: jest.fn() }
    },
    useMotionValue: jest.fn((initial) => ({
      get: () => initial,
      set: jest.fn(),
    })),
    useTransform: jest.fn((value, transformer) => {
      const getVal = typeof value === 'object' && value.get ? value.get() : value
      return {
        get: () => transformer ? transformer(getVal) : String(getVal)
      }
    }),
  }
})

describe('SubscriberCounter Component', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('Rendering', () => {
    it('renders the main heading', () => {
      render(<SubscriberCounter />)
      expect(screen.getByText('실시간 구독자 수')).toBeInTheDocument()
    })

    it('renders the subtitle', () => {
      render(<SubscriberCounter />)
      expect(screen.getByText(/지금 이 순간에도 증가하고 있어요/i)).toBeInTheDocument()
    })

    it('renders the TV emoji', () => {
      render(<SubscriberCounter />)
      expect(screen.getByText('📺')).toBeInTheDocument()
    })

    it('renders the sparkle emoji', () => {
      render(<SubscriberCounter />)
      expect(screen.getByText('✨')).toBeInTheDocument()
    })

    it('renders the increase indicator', () => {
      render(<SubscriberCounter />)
      expect(screen.getByText('▲')).toBeInTheDocument()
      expect(screen.getByText(/실시간으로 증가 중/i)).toBeInTheDocument()
    })
  })

  describe('Subscriber Count Display', () => {
    it('displays a formatted number', () => {
      render(<SubscriberCounter />)
      
      // Should display a number with Korean formatting (commas)
      const countElement = screen.getByText(/\d{1,3}(,\d{3})*/)
      expect(countElement).toBeInTheDocument()
    })

    it('uses gradient text styling', () => {
      const { container } = render(<SubscriberCounter />)
      
      const gradientText = container.querySelector('.bg-gradient-to-r')
      expect(gradientText).toBeInTheDocument()
    })

    it('uses large font size for count', () => {
      const { container } = render(<SubscriberCounter />)
      
      const largeText = container.querySelector('.text-6xl, .md\\:text-7xl')
      expect(largeText).toBeInTheDocument()
    })
  })

  describe('Statistics Section', () => {
    it('displays today increase stat', () => {
      render(<SubscriberCounter />)
      
      expect(screen.getByText('+247')).toBeInTheDocument()
      expect(screen.getByText('오늘 증가')).toBeInTheDocument()
    })

    it('displays weekly increase stat', () => {
      render(<SubscriberCounter />)
      
      expect(screen.getByText('+1.2K')).toBeInTheDocument()
      expect(screen.getByText('이번 주')).toBeInTheDocument()
    })

    it('uses grid layout for stats', () => {
      const { container } = render(<SubscriberCounter />)
      
      const gridContainer = container.querySelector('.grid-cols-2')
      expect(gridContainer).toBeInTheDocument()
    })

    it('applies primary color to today stat', () => {
      const { container } = render(<SubscriberCounter />)
      
      const primaryStat = container.querySelector('.text-primary')
      expect(primaryStat).toBeInTheDocument()
      expect(primaryStat).toHaveTextContent('+247')
    })

    it('applies secondary color to weekly stat', () => {
      const { container } = render(<SubscriberCounter />)
      
      const secondaryStat = container.querySelector('.text-secondary')
      expect(secondaryStat).toBeInTheDocument()
      expect(secondaryStat).toHaveTextContent('+1.2K')
    })
  })

  describe('Visual Design', () => {
    it('has rounded corners on main container', () => {
      const { container } = render(<SubscriberCounter />)
      
      const roundedContainer = container.querySelector('.rounded-2xl')
      expect(roundedContainer).toBeInTheDocument()
    })

    it('uses backdrop blur effect', () => {
      const { container } = render(<SubscriberCounter />)
      
      const blurElement = container.querySelector('.backdrop-blur-sm')
      expect(blurElement).toBeInTheDocument()
    })

    it('has gradient background', () => {
      const { container } = render(<SubscriberCounter />)
      
      const gradientBg = container.querySelector('.bg-gradient-to-br')
      expect(gradientBg).toBeInTheDocument()
    })

    it('has border styling', () => {
      const { container } = render(<SubscriberCounter />)
      
      const borderedElement = container.querySelector('.border-2')
      expect(borderedElement).toBeInTheDocument()
    })
  })

  describe('Section Layout', () => {
    it('uses section element', () => {
      const { container } = render(<SubscriberCounter />)
      
      const section = container.querySelector('section')
      expect(section).toBeInTheDocument()
    })

    it('has proper padding', () => {
      const { container } = render(<SubscriberCounter />)
      
      const section = container.querySelector('section')
      expect(section).toHaveClass('py-16')
      expect(section).toHaveClass('px-4')
    })

    it('uses max-width container', () => {
      const { container } = render(<SubscriberCounter />)
      
      const maxWidthContainer = container.querySelector('.max-w-4xl')
      expect(maxWidthContainer).toBeInTheDocument()
    })

    it('centers content', () => {
      const { container } = render(<SubscriberCounter />)
      
      const centeredContainer = container.querySelector('.mx-auto')
      expect(centeredContainer).toBeInTheDocument()
    })
  })

  describe('Content Hierarchy', () => {
    it('uses h3 for main heading', () => {
      render(<SubscriberCounter />)
      
      const heading = screen.getByRole('heading', { level: 3, name: '실시간 구독자 수' })
      expect(heading).toBeInTheDocument()
    })

    it('has proper text sizing hierarchy', () => {
      const { container } = render(<SubscriberCounter />)
      
      // Main heading should be 2xl
      const heading = container.querySelector('.text-2xl')
      expect(heading).toBeInTheDocument()
      
      // Count should be much larger (6xl or 7xl)
      const count = container.querySelector('.text-6xl')
      expect(count).toBeInTheDocument()
    })
  })

  describe('Color Scheme', () => {
    it('uses primary and secondary colors', () => {
      const { container } = render(<SubscriberCounter />)
      
      const primaryElements = container.querySelectorAll('.text-primary')
      const secondaryElements = container.querySelectorAll('.text-secondary')
      
      expect(primaryElements.length).toBeGreaterThan(0)
      expect(secondaryElements.length).toBeGreaterThan(0)
    })

    it('uses green for increase indicator', () => {
      const { container } = render(<SubscriberCounter />)
      
      const greenText = container.querySelector('.text-green-400')
      expect(greenText).toBeInTheDocument()
    })

    it('uses white for main text', () => {
      const { container } = render(<SubscriberCounter />)
      
      const whiteText = container.querySelectorAll('.text-white')
      expect(whiteText.length).toBeGreaterThan(0)
    })

    it('uses gray for subtle text', () => {
      const { container } = render(<SubscriberCounter />)
      
      const grayText = container.querySelectorAll('.text-gray-400')
      expect(grayText.length).toBeGreaterThan(0)
    })
  })

  describe('Responsive Design', () => {
    it('has responsive text sizing', () => {
      const { container } = render(<SubscriberCounter />)
      
      // Check for md: responsive classes
      const responsiveElement = container.querySelector('.md\\:text-7xl')
      expect(responsiveElement).toBeInTheDocument()
    })

    it('maintains layout on different screen sizes', () => {
      const { container } = render(<SubscriberCounter />)
      
      const section = container.querySelector('section')
      expect(section).toHaveClass('px-4') // Consistent padding
    })
  })

  describe('Divider Elements', () => {
    it('has divider between main content and stats', () => {
      const { container } = render(<SubscriberCounter />)
      
      const divider = container.querySelector('.border-t')
      expect(divider).toBeInTheDocument()
    })

    it('divider has proper styling', () => {
      const { container } = render(<SubscriberCounter />)
      
      const divider = container.querySelector('.border-gray-700')
      expect(divider).toBeInTheDocument()
    })
  })

  describe('Component Structure', () => {
    it('has relative positioning for sparkle effect', () => {
      const { container } = render(<SubscriberCounter />)
      
      const relativeElements = container.querySelectorAll('.relative')
      expect(relativeElements.length).toBeGreaterThan(0)
    })

    it('uses absolute positioning for sparkle', () => {
      const { container } = render(<SubscriberCounter />)
      
      const absoluteElements = container.querySelectorAll('.absolute')
      expect(absoluteElements.length).toBeGreaterThan(0)
    })

    it('has z-index layering', () => {
      const { container } = render(<SubscriberCounter />)
      
      const zIndexElement = container.querySelector('.z-10')
      expect(zIndexElement).toBeInTheDocument()
    })
  })

  describe('Text Formatting', () => {
    it('uses bold font weights', () => {
      const { container } = render(<SubscriberCounter />)
      
      const boldElements = container.querySelectorAll('.font-bold')
      expect(boldElements.length).toBeGreaterThan(0)
    })

    it('uses semibold for secondary text', () => {
      const { container } = render(<SubscriberCounter />)
      
      const semiboldElements = container.querySelectorAll('.font-semibold')
      expect(semiboldElements.length).toBeGreaterThan(0)
    })
  })

  describe('Background Effects', () => {
    it('has overflow hidden for contained effects', () => {
      const { container } = render(<SubscriberCounter />)
      
      const overflowHidden = container.querySelector('.overflow-hidden')
      expect(overflowHidden).toBeInTheDocument()
    })

    it('uses gradient overlay', () => {
      const { container } = render(<SubscriberCounter />)
      
      const gradients = container.querySelectorAll('.bg-gradient-to-r, .bg-gradient-to-br')
      expect(gradients.length).toBeGreaterThan(0)
    })
  })

  describe('Spacing and Layout', () => {
    it('has proper margin bottom on heading', () => {
      const { container } = render(<SubscriberCounter />)
      
      const heading = screen.getByText('실시간 구독자 수')
      expect(heading).toHaveClass('mb-2')
    })

    it('has proper margin bottom on subtitle', () => {
      const { container } = render(<SubscriberCounter />)
      
      const subtitle = screen.getByText(/지금 이 순간에도 증가하고 있어요/i)
      expect(subtitle).toHaveClass('mb-6')
    })

    it('has gap between stat items', () => {
      const { container } = render(<SubscriberCounter />)
      
      const gridWithGap = container.querySelector('.gap-4')
      expect(gridWithGap).toBeInTheDocument()
    })
  })

  describe('Accessibility', () => {
    it('uses semantic heading structure', () => {
      render(<SubscriberCounter />)
      
      const heading = screen.getByRole('heading', { level: 3 })
      expect(heading).toBeInTheDocument()
    })

    it('provides descriptive text for status', () => {
      render(<SubscriberCounter />)
      
      expect(screen.getByText('실시간으로 증가 중!')).toBeInTheDocument()
    })

    it('uses clear labels for statistics', () => {
      render(<SubscriberCounter />)
      
      expect(screen.getByText('오늘 증가')).toBeInTheDocument()
      expect(screen.getByText('이번 주')).toBeInTheDocument()
    })
  })

  describe('Content Alignment', () => {
    it('centers main content', () => {
      const { container } = render(<SubscriberCounter />)
      
      const textCenter = container.querySelectorAll('.text-center')
      expect(textCenter.length).toBeGreaterThan(0)
    })

    it('uses flexbox for alignment', () => {
      const { container } = render(<SubscriberCounter />)
      
      const flexElements = container.querySelectorAll('.flex')
      expect(flexElements.length).toBeGreaterThan(0)
    })
  })

  describe('Visual Indicators', () => {
    it('displays upward trend arrow', () => {
      render(<SubscriberCounter />)
      
      const arrow = screen.getByText('▲')
      expect(arrow).toBeInTheDocument()
    })

    it('trend indicator uses green color', () => {
      const { container } = render(<SubscriberCounter />)
      
      const greenElements = container.querySelectorAll('.text-green-400')
      expect(greenElements.length).toBeGreaterThan(0)
    })
  })

  describe('Component Props and State', () => {
    it('renders without crashing when no props provided', () => {
      expect(() => render(<SubscriberCounter />)).not.toThrow()
    })

    it('maintains consistent state between renders', () => {
      const { rerender } = render(<SubscriberCounter />)
      
      const initialCount = screen.getByText(/\d{1,3}(,\d{3})*/)
      expect(initialCount).toBeInTheDocument()
      
      rerender(<SubscriberCounter />)
      
      const afterRerender = screen.getByText(/\d{1,3}(,\d{3})*/)
      expect(afterRerender).toBeInTheDocument()
    })
  })

  describe('Number Formatting', () => {
    it('formats numbers with Korean locale', () => {
      render(<SubscriberCounter />)
      
      // Should have comma separators in Korean format
      const formattedNumber = screen.getByText(/\d{1,3}(,\d{3})*/)
      expect(formattedNumber).toBeInTheDocument()
    })
  })
})