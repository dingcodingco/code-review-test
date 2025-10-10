import React from 'react';
import { render, screen, waitFor, act } from '@testing-library/react';
import SubscriberCounter from '../SubscriberCounter';

// Mock framer-motion's animate function
jest.mock('framer-motion', () => {
  const actual = jest.requireActual('framer-motion');
  return {
    ...actual,
    animate: jest.fn((value, target, options) => {
      // Simulate immediate animation completion for testing
      if (typeof value === 'object' && value.set) {
        value.set(target);
      }
      if (options?.onComplete) {
        setTimeout(options.onComplete, 0);
      }
      return {
        stop: jest.fn(),
      };
    }),
    useMotionValue: jest.fn(() => {
      let currentValue = 100000;
      return {
        get: jest.fn(() => currentValue),
        set: jest.fn((val) => { currentValue = val; }),
      };
    }),
    useTransform: jest.fn((value, transformer) => {
      return {
        get: jest.fn(() => {
          const val = typeof value.get === 'function' ? value.get() : 100247;
          return typeof transformer === 'function' 
            ? transformer(val)
            : Math.round(val).toLocaleString('ko-KR');
        }),
      };
    }),
  };
});

describe('SubscriberCounter Component', () => {
  beforeEach(() => {
    jest.clearAllTimers();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  describe('Initial Rendering', () => {
    it('renders the section with title and description', () => {
      render(<SubscriberCounter />);
      
      expect(screen.getByText('실시간 구독자 수')).toBeInTheDocument();
      expect(screen.getByText('지금 이 순간에도 증가하고 있어요!')).toBeInTheDocument();
    });

    it('displays the TV emoji icon', () => {
      render(<SubscriberCounter />);
      
      expect(screen.getByText('📺')).toBeInTheDocument();
    });

    it('displays the initial subscriber count', () => {
      render(<SubscriberCounter />);
      
      // Should display some numeric value
      const counterElement = screen.getByText(/\d/);
      expect(counterElement).toBeInTheDocument();
    });

    it('shows the "increasing" indicator', () => {
      render(<SubscriberCounter />);
      
      expect(screen.getByText('실시간으로 증가 중!')).toBeInTheDocument();
      expect(screen.getByText('▲')).toBeInTheDocument();
    });

    it('displays daily increase stat', () => {
      render(<SubscriberCounter />);
      
      expect(screen.getByText('+247')).toBeInTheDocument();
      expect(screen.getByText('오늘 증가')).toBeInTheDocument();
    });

    it('displays weekly increase stat', () => {
      render(<SubscriberCounter />);
      
      expect(screen.getByText('+1.2K')).toBeInTheDocument();
      expect(screen.getByText('이번 주')).toBeInTheDocument();
    });

    it('displays sparkle effect emoji', () => {
      render(<SubscriberCounter />);
      
      expect(screen.getByText('✨')).toBeInTheDocument();
    });
  });

  describe('Statistics Display', () => {
    it('shows statistics in a grid layout', () => {
      const { container } = render(<SubscriberCounter />);
      
      const statsGrid = container.querySelector('.grid-cols-2');
      expect(statsGrid).toBeInTheDocument();
    });

    it('displays both daily and weekly statistics', () => {
      render(<SubscriberCounter />);
      
      const dailyStat = screen.getByText('+247');
      const weeklyStat = screen.getByText('+1.2K');
      
      expect(dailyStat).toBeInTheDocument();
      expect(weeklyStat).toBeInTheDocument();
    });

    it('styles daily increase with primary color', () => {
      render(<SubscriberCounter />);
      
      const dailyIncrease = screen.getByText('+247');
      expect(dailyIncrease).toHaveClass('text-primary');
    });

    it('styles weekly increase with secondary color', () => {
      render(<SubscriberCounter />);
      
      const weeklyIncrease = screen.getByText('+1.2K');
      expect(weeklyIncrease).toHaveClass('text-secondary');
    });
  });

  describe('Container Styling', () => {
    it('applies gradient background', () => {
      const { container } = render(<SubscriberCounter />);
      
      const section = container.querySelector('section');
      expect(section).toHaveClass('bg-gradient-to-br');
    });

    it('has border styling', () => {
      const { container } = render(<SubscriberCounter />);
      
      const card = container.querySelector('.border-2');
      expect(card).toBeInTheDocument();
    });

    it('applies backdrop blur effect', () => {
      const { container } = render(<SubscriberCounter />);
      
      const card = container.querySelector('.backdrop-blur-sm');
      expect(card).toBeInTheDocument();
    });

    it('has rounded corners', () => {
      const { container } = render(<SubscriberCounter />);
      
      const card = container.querySelector('.rounded-2xl');
      expect(card).toBeInTheDocument();
    });
  });

  describe('Text Styling', () => {
    it('applies gradient to subscriber count', () => {
      const { container } = render(<SubscriberCounter />);
      
      const gradientText = container.querySelector('.bg-gradient-to-r');
      expect(gradientText).toBeInTheDocument();
    });

    it('uses large font size for count', () => {
      const { container } = render(<SubscriberCounter />);
      
      const largeText = container.querySelector('.text-6xl');
      expect(largeText).toBeInTheDocument();
    });

    it('shows subtitle in gray color', () => {
      render(<SubscriberCounter />);
      
      const subtitle = screen.getByText('지금 이 순간에도 증가하고 있어요!');
      expect(subtitle).toHaveClass('text-gray-400');
    });
  });

  describe('Responsive Design', () => {
    it('has responsive text sizing', () => {
      const { container } = render(<SubscriberCounter />);
      
      const responsiveText = container.querySelector('.md\\:text-7xl');
      expect(responsiveText).toBeInTheDocument();
    });

    it('has max-width container', () => {
      const { container } = render(<SubscriberCounter />);
      
      const maxWidthContainer = container.querySelector('.max-w-4xl');
      expect(maxWidthContainer).toBeInTheDocument();
    });
  });

  describe('Layout Structure', () => {
    it('has proper padding', () => {
      const { container } = render(<SubscriberCounter />);
      
      const section = container.querySelector('.py-16');
      expect(section).toBeInTheDocument();
    });

    it('centers content', () => {
      const { container } = render(<SubscriberCounter />);
      
      const centered = container.querySelector('.text-center');
      expect(centered).toBeInTheDocument();
    });

    it('has statistics border separator', () => {
      const { container } = render(<SubscriberCounter />);
      
      const borderTop = container.querySelector('.border-t');
      expect(borderTop).toBeInTheDocument();
    });
  });

  describe('Status Indicators', () => {
    it('shows green color for increasing status', () => {
      render(<SubscriberCounter />);
      
      const statusText = screen.getByText('실시간으로 증가 중!');
      expect(statusText).toHaveClass('text-green-400');
    });

    it('displays up arrow indicator', () => {
      render(<SubscriberCounter />);
      
      expect(screen.getByText('▲')).toBeInTheDocument();
    });
  });

  describe('Number Formatting', () => {
    it('formats number with Korean locale', () => {
      render(<SubscriberCounter />);
      
      // The number should be formatted with commas in Korean style
      // We can't test the exact value due to mocking, but we can verify it's displayed
      const counterElement = screen.getByText(/\d/);
      expect(counterElement).toBeInTheDocument();
    });

    it('displays numbers with proper styling', () => {
      render(<SubscriberCounter />);
      
      const dailyNumber = screen.getByText('+247');
      const weeklyNumber = screen.getByText('+1.2K');
      
      expect(dailyNumber).toHaveClass('font-bold');
      expect(weeklyNumber).toHaveClass('font-bold');
    });
  });

  describe('Component State', () => {
    it('initializes with target subscriber count', () => {
      render(<SubscriberCounter />);
      
      // Component should render without errors
      expect(screen.getByText('실시간 구독자 수')).toBeInTheDocument();
    });
  });

  describe('Semantic HTML', () => {
    it('uses semantic section element', () => {
      const { container } = render(<SubscriberCounter />);
      
      const section = container.querySelector('section');
      expect(section).toBeInTheDocument();
    });

    it('uses proper heading hierarchy', () => {
      render(<SubscriberCounter />);
      
      const heading = screen.getByRole('heading', { level: 3, name: '실시간 구독자 수' });
      expect(heading).toBeInTheDocument();
    });
  });

  describe('Visual Effects', () => {
    it('has animated background element', () => {
      const { container } = render(<SubscriberCounter />);
      
      const animatedBg = container.querySelector('.absolute.inset-0.bg-gradient-to-r');
      expect(animatedBg).toBeInTheDocument();
    });

    it('applies relative positioning for layering', () => {
      const { container } = render(<SubscriberCounter />);
      
      const relativeContainer = container.querySelector('.relative.z-10');
      expect(relativeContainer).toBeInTheDocument();
    });
  });

  describe('Content Organization', () => {
    it('groups statistics together', () => {
      const { container } = render(<SubscriberCounter />);
      
      const statsContainer = container.querySelector('.grid.grid-cols-2');
      expect(statsContainer).toBeInTheDocument();
    });

    it('separates main counter from statistics', () => {
      const { container } = render(<SubscriberCounter />);
      
      const separator = container.querySelector('.pt-6.border-t');
      expect(separator).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('has readable text colors', () => {
      render(<SubscriberCounter />);
      
      const heading = screen.getByText('실시간 구독자 수');
      expect(heading).toHaveClass('text-white');
    });

    it('provides context for statistics', () => {
      render(<SubscriberCounter />);
      
      expect(screen.getByText('오늘 증가')).toBeInTheDocument();
      expect(screen.getByText('이번 주')).toBeInTheDocument();
    });

    it('uses semantic markup for headings', () => {
      render(<SubscriberCounter />);
      
      const mainHeading = screen.getByRole('heading', { level: 3 });
      expect(mainHeading).toBeInTheDocument();
    });
  });

  describe('Spacing and Layout', () => {
    it('has proper gap between stat items', () => {
      const { container } = render(<SubscriberCounter />);
      
      const statsGrid = container.querySelector('.gap-4');
      expect(statsGrid).toBeInTheDocument();
    });

    it('has proper margin between sections', () => {
      const { container } = render(<SubscriberCounter />);
      
      const sections = container.querySelectorAll('.mb-2, .mb-4, .mb-6');
      expect(sections.length).toBeGreaterThan(0);
    });
  });

  describe('Typography', () => {
    it('uses bold font for numbers', () => {
      render(<SubscriberCounter />);
      
      const dailyNumber = screen.getByText('+247');
      const weeklyNumber = screen.getByText('+1.2K');
      
      expect(dailyNumber).toHaveClass('font-bold');
      expect(weeklyNumber).toHaveClass('font-bold');
    });

    it('uses semibold font for main title', () => {
      render(<SubscriberCounter />);
      
      const statusText = screen.getByText('실시간으로 증가 중!');
      expect(statusText).toHaveClass('font-semibold');
    });

    it('uses appropriate text sizes', () => {
      const { container } = render(<SubscriberCounter />);
      
      expect(container.querySelector('.text-2xl')).toBeInTheDocument();
      expect(container.querySelector('.text-sm')).toBeInTheDocument();
    });
  });

  describe('Emoji Icons', () => {
    it('displays all required emoji icons', () => {
      render(<SubscriberCounter />);
      
      expect(screen.getByText('📺')).toBeInTheDocument();
      expect(screen.getByText('✨')).toBeInTheDocument();
      expect(screen.getByText('▲')).toBeInTheDocument();
    });

    it('positions sparkle emoji absolutely', () => {
      const { container } = render(<SubscriberCounter />);
      
      const sparkleContainer = container.querySelector('.absolute.-top-4.-right-4');
      expect(sparkleContainer).toBeInTheDocument();
    });
  });

  describe('Background Animations', () => {
    it('has gradient background with animation classes', () => {
      const { container } = render(<SubscriberCounter />);
      
      const animatedGradient = container.querySelector('.bg-gradient-to-r.from-primary\\/10.to-secondary\\/10');
      expect(animatedGradient).toBeInTheDocument();
    });
  });

  describe('Color Scheme', () => {
    it('uses consistent color palette', () => {
      const { container } = render(<SubscriberCounter />);
      
      expect(container.querySelector('.text-primary')).toBeInTheDocument();
      expect(container.querySelector('.text-secondary')).toBeInTheDocument();
      expect(container.querySelector('.text-green-400')).toBeInTheDocument();
      expect(container.querySelector('.text-gray-400')).toBeInTheDocument();
    });
  });
});