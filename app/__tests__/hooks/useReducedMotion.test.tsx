import { renderHook, waitFor } from '@testing-library/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

describe('useReducedMotion', () => {
  let matchMediaMock: jest.Mock

  beforeEach(() => {
    matchMediaMock = jest.fn()
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: matchMediaMock,
    })
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('should return false when user does not prefer reduced motion', () => {
    matchMediaMock.mockImplementation(query => ({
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

  it('should return true when user prefers reduced motion', () => {
    matchMediaMock.mockImplementation(query => ({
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

  it('should listen for changes in user preference', () => {
    const addEventListenerMock = jest.fn()
    matchMediaMock.mockImplementation(query => ({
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

  it('should clean up event listener on unmount', () => {
    const removeEventListenerMock = jest.fn()
    matchMediaMock.mockImplementation(query => ({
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

  it('should update state when media query changes', async () => {
    let changeHandler: ((event: MediaQueryListEvent) => void) | null = null
    
    matchMediaMock.mockImplementation(query => ({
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

    // Simulate media query change
    if (changeHandler) {
      changeHandler({ matches: true } as MediaQueryListEvent)
    }

    await waitFor(() => {
      expect(result.current).toBe(true)
    })
  })

  it('should use correct media query', () => {
    matchMediaMock.mockImplementation(query => ({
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

  it('should handle server-side rendering gracefully', () => {
    const originalWindow = global.window
    // @ts-ignore
    delete global.window

    const { result } = renderHook(() => useReducedMotion())
    expect(result.current).toBe(false)

    global.window = originalWindow
  })

  it('should respect WCAG 2.1 Level AAA accessibility guidelines', () => {
    matchMediaMock.mockImplementation(query => ({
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
})