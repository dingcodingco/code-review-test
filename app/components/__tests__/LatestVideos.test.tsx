import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LatestVideos from '../LatestVideos';

describe('LatestVideos Component', () => {
  describe('Initial Rendering', () => {
    it('renders the section title and description', () => {
      render(<LatestVideos />);
      
      expect(screen.getByText('최신 영상')).toBeInTheDocument();
      expect(screen.getByText('따끈따끈한 새 영상을 가장 먼저 만나보세요!')).toBeInTheDocument();
    });

    it('displays the animated film emoji', () => {
      render(<LatestVideos />);
      
      expect(screen.getByText('🎬')).toBeInTheDocument();
    });

    it('renders all video cards', () => {
      render(<LatestVideos />);
      
      expect(screen.getByText('Next.js 15 새로운 기능 완벽 정리')).toBeInTheDocument();
      expect(screen.getByText('React Server Components 실전 활용법')).toBeInTheDocument();
      expect(screen.getByText('TypeScript 5.0 마스터하기')).toBeInTheDocument();
      expect(screen.getByText('Tailwind CSS 고급 테크닉')).toBeInTheDocument();
    });

    it('displays "View All" button', () => {
      render(<LatestVideos />);
      
      expect(screen.getByText('전체 영상 보기')).toBeInTheDocument();
    });
  });

  describe('Video Card Content', () => {
    it('displays video titles correctly', () => {
      render(<LatestVideos />);
      
      const titles = [
        'Next.js 15 새로운 기능 완벽 정리',
        'React Server Components 실전 활용법',
        'TypeScript 5.0 마스터하기',
        'Tailwind CSS 고급 테크닉'
      ];
      
      titles.forEach(title => {
        expect(screen.getByText(title)).toBeInTheDocument();
      });
    });

    it('displays video descriptions', () => {
      render(<LatestVideos />);
      
      expect(screen.getByText('Next.js 15의 모든 새로운 기능을 실습과 함께 알아봅니다')).toBeInTheDocument();
      expect(screen.getByText('RSC를 활용한 성능 최적화 전략을 배워봅니다')).toBeInTheDocument();
      expect(screen.getByText('타입스크립트 5.0의 핵심 기능을 실습합니다')).toBeInTheDocument();
      expect(screen.getByText('프로처럼 Tailwind를 사용하는 방법')).toBeInTheDocument();
    });

    it('displays video thumbnails as emojis', () => {
      render(<LatestVideos />);
      
      const thumbnails = ['🚀', '⚛️', '📘', '🎨'];
      thumbnails.forEach(emoji => {
        expect(screen.getByText(emoji)).toBeInTheDocument();
      });
    });

    it('displays view counts correctly', () => {
      render(<LatestVideos />);
      
      expect(screen.getByText('15.2K')).toBeInTheDocument();
      expect(screen.getByText('12.8K')).toBeInTheDocument();
      expect(screen.getByText('18.5K')).toBeInTheDocument();
      expect(screen.getByText('20.1K')).toBeInTheDocument();
    });

    it('displays upload dates', () => {
      render(<LatestVideos />);
      
      expect(screen.getByText('2일 전')).toBeInTheDocument();
      expect(screen.getAllByText('5일 전')).toHaveLength(1);
      expect(screen.getAllByText('1주 전')).toHaveLength(2);
    });

    it('displays video durations', () => {
      render(<LatestVideos />);
      
      expect(screen.getByText('18:45')).toBeInTheDocument();
      expect(screen.getByText('22:30')).toBeInTheDocument();
      expect(screen.getByText('25:15')).toBeInTheDocument();
      expect(screen.getByText('16:20')).toBeInTheDocument();
    });

    it('shows NEW badge on first two videos', () => {
      render(<LatestVideos />);
      
      const newBadges = screen.getAllByText('NEW');
      expect(newBadges).toHaveLength(2);
    });

    it('displays eye icon for view counts', () => {
      render(<LatestVideos />);
      
      const eyeIcons = screen.getAllByText('👁️');
      expect(eyeIcons.length).toBeGreaterThanOrEqual(4);
    });

    it('displays watch button on each video', () => {
      render(<LatestVideos />);
      
      const watchButtons = screen.getAllByText('시청하기');
      expect(watchButtons).toHaveLength(4);
    });
  });

  describe('Video Grid Layout', () => {
    it('renders videos in a grid layout', () => {
      const { container } = render(<LatestVideos />);
      
      const grid = container.querySelector('.grid');
      expect(grid).toBeInTheDocument();
      expect(grid).toHaveClass('grid-cols-1', 'md:grid-cols-2');
    });

    it('displays exactly 4 video cards', () => {
      render(<LatestVideos />);
      
      const videoCards = screen.getAllByRole('heading', { level: 3 });
      expect(videoCards).toHaveLength(4);
    });
  });

  describe('External Link', () => {
    it('"View All" button links to YouTube', () => {
      render(<LatestVideos />);
      
      const viewAllButton = screen.getByText('전체 영상 보기').closest('a');
      expect(viewAllButton).toHaveAttribute('href', 'https://youtube.com');
      expect(viewAllButton).toHaveAttribute('target', '_blank');
      expect(viewAllButton).toHaveAttribute('rel', 'noopener noreferrer');
    });
  });

  describe('Video Data Structure', () => {
    it('maintains consistent video data structure', () => {
      render(<LatestVideos />);
      
      // Check that each video has all required information
      const videos = [
        { title: 'Next.js 15 새로운 기능 완벽 정리', views: '15.2K', duration: '18:45' },
        { title: 'React Server Components 실전 활용법', views: '12.8K', duration: '22:30' },
        { title: 'TypeScript 5.0 마스터하기', views: '18.5K', duration: '25:15' },
        { title: 'Tailwind CSS 고급 테크닉', views: '20.1K', duration: '16:20' },
      ];

      videos.forEach(video => {
        expect(screen.getByText(video.title)).toBeInTheDocument();
        expect(screen.getByText(video.views)).toBeInTheDocument();
        expect(screen.getByText(video.duration)).toBeInTheDocument();
      });
    });
  });

  describe('Responsive Design', () => {
    it('has responsive grid classes', () => {
      const { container } = render(<LatestVideos />);
      
      const grid = container.querySelector('.grid');
      expect(grid).toHaveClass('md:grid-cols-2');
    });

    it('has proper max-width container', () => {
      const { container } = render(<LatestVideos />);
      
      const maxWidthContainer = container.querySelector('.max-w-7xl');
      expect(maxWidthContainer).toBeInTheDocument();
    });
  });

  describe('Styling and Classes', () => {
    it('applies background gradient', () => {
      const { container } = render(<LatestVideos />);
      
      const section = container.querySelector('section');
      expect(section).toHaveClass('bg-gray-900/30');
    });

    it('has proper padding', () => {
      const { container } = render(<LatestVideos />);
      
      const section = container.querySelector('section');
      expect(section).toHaveClass('py-20');
    });

    it('video cards have hover effects', () => {
      const { container } = render(<LatestVideos />);
      
      const videoCards = container.querySelectorAll('.group');
      expect(videoCards.length).toBeGreaterThanOrEqual(4);
    });
  });

  describe('Content Formatting', () => {
    it('formats view counts with K suffix', () => {
      render(<LatestVideos />);
      
      const viewCounts = ['15.2K', '12.8K', '18.5K', '20.1K'];
      viewCounts.forEach(count => {
        expect(screen.getByText(count)).toBeInTheDocument();
      });
    });

    it('displays time in MM:SS format', () => {
      render(<LatestVideos />);
      
      const durations = ['18:45', '22:30', '25:15', '16:20'];
      durations.forEach(duration => {
        expect(screen.getByText(duration)).toBeInTheDocument();
      });
    });

    it('displays relative dates in Korean', () => {
      render(<LatestVideos />);
      
      expect(screen.getByText('2일 전')).toBeInTheDocument();
      expect(screen.getByText('5일 전')).toBeInTheDocument();
      expect(screen.getAllByText('1주 전')).toHaveLength(2);
    });
  });

  describe('NEW Badge Display', () => {
    it('shows NEW badge only on videos with index < 2', () => {
      render(<LatestVideos />);
      
      const newBadges = screen.getAllByText('NEW');
      expect(newBadges).toHaveLength(2);
    });

    it('NEW badge has primary background color', () => {
      const { container } = render(<LatestVideos />);
      
      const newBadges = screen.getAllByText('NEW');
      newBadges.forEach(badge => {
        expect(badge).toHaveClass('bg-primary');
      });
    });
  });

  describe('Video Metadata Display', () => {
    it('displays all video metadata elements together', () => {
      render(<LatestVideos />);
      
      // For the first video
      expect(screen.getByText('15.2K')).toBeInTheDocument();
      expect(screen.getByText('2일 전')).toBeInTheDocument();
      expect(screen.getByText('18:45')).toBeInTheDocument();
    });

    it('separates view count and upload date', () => {
      const { container } = render(<LatestVideos />);
      
      const metadataContainers = container.querySelectorAll('.flex.items-center.gap-4');
      expect(metadataContainers.length).toBeGreaterThan(0);
    });
  });

  describe('Watch Button', () => {
    it('renders watch button for each video', () => {
      render(<LatestVideos />);
      
      const watchButtons = screen.getAllByText('시청하기');
      expect(watchButtons).toHaveLength(4);
    });

    it('watch button has arrow indicator', () => {
      render(<LatestVideos />);
      
      const arrows = screen.getAllByText('→');
      // At least 4 for videos, plus 1 for "View All" button
      expect(arrows.length).toBeGreaterThanOrEqual(5);
    });

    it('watch button is styled as primary color', () => {
      const { container } = render(<LatestVideos />);
      
      const watchButtons = screen.getAllByText('시청하기');
      watchButtons.forEach(button => {
        expect(button).toHaveClass('text-primary');
      });
    });
  });

  describe('Thumbnail Display', () => {
    it('displays emoji thumbnails with gradient background', () => {
      const { container } = render(<LatestVideos />);
      
      const thumbnailContainers = container.querySelectorAll('.aspect-video');
      expect(thumbnailContainers).toHaveLength(4);
    });

    it('maintains aspect ratio for thumbnails', () => {
      const { container } = render(<LatestVideos />);
      
      const thumbnails = container.querySelectorAll('.aspect-video');
      thumbnails.forEach(thumb => {
        expect(thumb).toHaveClass('aspect-video');
      });
    });
  });

  describe('Border and Hover States', () => {
    it('video cards have border styling', () => {
      const { container } = render(<LatestVideos />);
      
      const cards = container.querySelectorAll('.border-gray-800');
      expect(cards.length).toBeGreaterThan(0);
    });

    it('video cards have hover transition classes', () => {
      const { container } = render(<LatestVideos />);
      
      const cards = container.querySelectorAll('.hover\\:border-primary');
      expect(cards.length).toBeGreaterThan(0);
    });
  });

  describe('Section Structure', () => {
    it('has proper semantic HTML structure', () => {
      const { container } = render(<LatestVideos />);
      
      expect(container.querySelector('section')).toBeInTheDocument();
      expect(screen.getByRole('heading', { level: 2, name: '최신 영상' })).toBeInTheDocument();
    });

    it('groups videos in a container', () => {
      const { container } = render(<LatestVideos />);
      
      const videoContainer = container.querySelector('.max-w-7xl');
      expect(videoContainer).toBeInTheDocument();
    });
  });

  describe('Text Clamping', () => {
    it('applies line-clamp to titles', () => {
      const { container } = render(<LatestVideos />);
      
      const titles = container.querySelectorAll('.line-clamp-2');
      expect(titles.length).toBeGreaterThan(0);
    });

    it('applies line-clamp to descriptions', () => {
      const { container } = render(<LatestVideos />);
      
      const descriptions = container.querySelectorAll('.line-clamp-2');
      // Should have both titles and descriptions with line-clamp
      expect(descriptions.length).toBeGreaterThanOrEqual(8); // 4 titles + 4 descriptions
    });
  });

  describe('Accessibility', () => {
    it('has proper heading hierarchy', () => {
      render(<LatestVideos />);
      
      const h2 = screen.getByRole('heading', { level: 2 });
      const h3s = screen.getAllByRole('heading', { level: 3 });
      
      expect(h2).toBeInTheDocument();
      expect(h3s).toHaveLength(4);
    });

    it('"View All" link has proper rel attributes', () => {
      render(<LatestVideos />);
      
      const link = screen.getByText('전체 영상 보기').closest('a');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });

    it('duration badges are readable', () => {
      render(<LatestVideos />);
      
      const durations = ['18:45', '22:30', '25:15', '16:20'];
      durations.forEach(duration => {
        const element = screen.getByText(duration);
        expect(element).toBeInTheDocument();
        expect(element).toHaveClass('text-sm');
      });
    });
  });

  describe('Gap and Spacing', () => {
    it('has proper spacing between video cards', () => {
      const { container } = render(<LatestVideos />);
      
      const grid = container.querySelector('.grid');
      expect(grid).toHaveClass('gap-6');
    });

    it('has proper padding in video card content', () => {
      const { container } = render(<LatestVideos />);
      
      const contentAreas = container.querySelectorAll('.p-5');
      expect(contentAreas.length).toBeGreaterThanOrEqual(4);
    });
  });
});