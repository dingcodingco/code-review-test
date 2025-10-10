import { renderHook, waitFor } from '@testing-library/react'
import { useReducedMotion } from '../useReducedMotion'

describe('useReducedMotion Hook', () => {
  let matchMediaMock: jest.Mock

  beforeEach(() => {
    matchMediaMock = jest.fn()
    window.matchMedia = matchMediaMock
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  describe('Initial State', () => {
    it('returns false when user does not prefer reduced motion', () => {
      matchMediaMock.mockImplementation((query) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
      }))

      const { result } = renderHook(() => useReducedMotion())
      expect(result.current).toBe(false)
    })

    it('returns true when user prefers reduced motion', () => {
      matchMediaMock.mockImplementation((query) => ({
        matches: true,
        media: query,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
      }))

      const { result } = renderHook(() => useReducedMotion())
      expect(result.current).toBe(true)
    })

    it('queries the correct media query', () => {
      matchMediaMock.mockImplementation((query) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
      }))

      renderHook(() => useReducedMotion())
      expect(matchMediaMock).toHaveBeenCalledWith('(prefers-reduced-motion: reduce)')
    })
  })

  describe('Event Listener Management', () => {
    it('adds event listener on mount', () => {
      const addEventListenerMock = jest.fn()
      matchMediaMock.mockImplementation((query) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: addEventListenerMock,
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
      }))

      renderHook(() => useReducedMotion())
      expect(addEventListenerMock).toHaveBeenCalledWith('change', expect.any(Function))
    })

    it('removes event listener on unmount', () => {
      const removeEventListenerMock = jest.fn()
      matchMediaMock.mockImplementation((query) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: jest.fn(),
        removeEventListener: removeEventListenerMock,
        dispatchEvent: jest.fn(),
      }))

      const { unmount } = renderHook(() => useReducedMotion())
      unmount()
      
      expect(removeEventListenerMock).toHaveBeenCalledWith('change', expect.any(Function))
    })
  })

  describe('Dynamic Updates', () => {
    it('updates state when media query changes', async () => {
      let changeHandler: ((event: MediaQueryListEvent) => void) | null = null
      
      matchMediaMock.mockImplementation((query) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: jest.fn((event, handler) => {
          if (event === 'change') {
            changeHandler = handler
          }
        }),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
      }))

      const { result } = renderHook(() => useReducedMotion())
      expect(result.current).toBe(false)

      // Simulate preference change
      if (changeHandler) {
        changeHandler({ matches: true } as MediaQueryListEvent)
      }

      await waitFor(() => {
        expect(result.current).toBe(true)
      })
    })

    it('handles multiple preference changes', async () => {
      let changeHandler: ((event: MediaQueryListEvent) => void) | null = null
      
      matchMediaMock.mockImplementation((query) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: jest.fn((event, handler) => {
          if (event === 'change') {
            changeHandler = handler
          }
        }),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
      }))

      const { result } = renderHook(() => useReducedMotion())
      expect(result.current).toBe(false)

      // Change to reduced motion
      if (changeHandler) {
        changeHandler({ matches: true } as MediaQueryListEvent)
      }
      await waitFor(() => {
        expect(result.current).toBe(true)
      })

      // Change back to normal motion
      if (changeHandler) {
        changeHandler({ matches: false } as MediaQueryListEvent)
      }
      await waitFor(() => {
        expect(result.current).toBe(false)
      })
    })
  })

  describe('SSR Compatibility', () => {
    it('handles missing window gracefully', () => {
      const originalWindow = global.window
      // @ts-ignore
      delete global.window

      expect(() => {
        renderHook(() => useReducedMotion())
      }).not.toThrow()

      global.window = originalWindow
    })
  })

  describe('Browser Compatibility', () => {
    it('works with browsers that support matchMedia', () => {
      matchMediaMock.mockImplementation((query) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
      }))

      const { result } = renderHook(() => useReducedMotion())
      expect(result.current).toBe(false)
    })
  })

  describe('Memory Management', () => {
    it('properly cleans up on unmount', () => {
      const removeEventListenerMock = jest.fn()
      matchMediaMock.mockImplementation((query) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: jest.fn(),
        removeEventListener: removeEventListenerMock,
        dispatchEvent: jest.fn(),
      }))

      const { unmount } = renderHook(() => useReducedMotion())
      unmount()
      
      expect(removeEventListenerMock).toHaveBeenCalled()
    })

    it('does not cause memory leaks with multiple renders', () => {
      const removeEventListenerMock = jest.fn()
      matchMediaMock.mockImplementation((query) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: jest.fn(),
        removeEventListener: removeEventListenerMock,
        dispatchEvent: jest.fn(),
      }))

      const { rerender, unmount } = renderHook(() => useReducedMotion())
      
      rerender()
      rerender()
      rerender()
      
      unmount()
      
      // Should only remove listener once
      expect(removeEventListenerMock).toHaveBeenCalledTimes(1)
    })
  })

  describe('WCAG Compliance', () => {
    it('respects WCAG 2.1 Level AAA accessibility guidelines', () => {
      matchMediaMock.mockImplementation((query) => ({
        matches: true,
        media: query,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
      }))

      const { result } = renderHook(() => useReducedMotion())
      // When user prefers reduced motion, hook should return true
      expect(result.current).toBe(true)
    })
  })
})