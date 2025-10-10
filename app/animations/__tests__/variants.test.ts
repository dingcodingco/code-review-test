import {
  fadeInUp,
  fadeIn,
  scaleIn,
  slideInFromTop,
  slideInFromLeft,
  rotateScaleIn,
  createInfiniteAnimation,
} from '../variants'

describe('Animation Variants', () => {
  describe('fadeInUp', () => {
    it('has correct initial state', () => {
      expect(fadeInUp.initial).toEqual({ opacity: 0, y: 30 })
    })

    it('has correct animate state', () => {
      expect(fadeInUp.animate).toEqual({ opacity: 1, y: 0 })
    })

    it('animates from invisible and below to visible and in place', () => {
      expect(fadeInUp.initial?.opacity).toBe(0)
      expect(fadeInUp.initial?.y).toBe(30)
      expect(fadeInUp.animate?.opacity).toBe(1)
      expect(fadeInUp.animate?.y).toBe(0)
    })
  })

  describe('fadeIn', () => {
    it('has correct initial state', () => {
      expect(fadeIn.initial).toEqual({ opacity: 0 })
    })

    it('has correct animate state', () => {
      expect(fadeIn.animate).toEqual({ opacity: 1 })
    })

    it('only animates opacity', () => {
      expect(Object.keys(fadeIn.initial || {})).toEqual(['opacity'])
      expect(Object.keys(fadeIn.animate || {})).toEqual(['opacity'])
    })
  })

  describe('scaleIn', () => {
    it('has correct initial state', () => {
      expect(scaleIn.initial).toEqual({ opacity: 0, scale: 0.5 })
    })

    it('has correct animate state', () => {
      expect(scaleIn.animate).toEqual({ opacity: 1, scale: 1 })
    })

    it('animates from half size to full size', () => {
      expect(scaleIn.initial?.scale).toBe(0.5)
      expect(scaleIn.animate?.scale).toBe(1)
    })

    it('combines opacity and scale animations', () => {
      expect(scaleIn.initial?.opacity).toBe(0)
      expect(scaleIn.animate?.opacity).toBe(1)
    })
  })

  describe('slideInFromTop', () => {
    it('has correct initial state', () => {
      expect(slideInFromTop.initial).toEqual({ y: -100, opacity: 0 })
    })

    it('has correct animate state', () => {
      expect(slideInFromTop.animate).toEqual({ y: 0, opacity: 1 })
    })

    it('slides from above the viewport', () => {
      expect(slideInFromTop.initial?.y).toBe(-100)
      expect(slideInFromTop.animate?.y).toBe(0)
    })
  })

  describe('slideInFromLeft', () => {
    it('has correct initial state', () => {
      expect(slideInFromLeft.initial).toEqual({ opacity: 0, x: -30 })
    })

    it('has correct animate state', () => {
      expect(slideInFromLeft.animate).toEqual({ opacity: 1, x: 0 })
    })

    it('slides from the left', () => {
      expect(slideInFromLeft.initial?.x).toBe(-30)
      expect(slideInFromLeft.animate?.x).toBe(0)
    })
  })

  describe('rotateScaleIn', () => {
    it('has correct initial state', () => {
      expect(rotateScaleIn.initial).toEqual({ scale: 0, rotate: -180 })
    })

    it('has correct animate state', () => {
      expect(rotateScaleIn.animate).toEqual({ scale: 1, rotate: 0 })
    })

    it('combines rotation and scale', () => {
      expect(rotateScaleIn.initial?.scale).toBe(0)
      expect(rotateScaleIn.initial?.rotate).toBe(-180)
      expect(rotateScaleIn.animate?.scale).toBe(1)
      expect(rotateScaleIn.animate?.rotate).toBe(0)
    })

    it('rotates counter-clockwise to normal', () => {
      expect(rotateScaleIn.initial?.rotate).toBeLessThan(0)
      expect(rotateScaleIn.animate?.rotate).toBe(0)
    })
  })

  describe('createInfiniteAnimation', () => {
    const mockAnimation = { scale: [1, 1.2, 1] }
    const mockTransition = { duration: 2, repeat: Infinity }

    it('returns empty object when reduced motion is preferred', () => {
      const result = createInfiniteAnimation(true, mockAnimation, mockTransition)
      expect(result).toEqual({})
    })

    it('returns animation config when reduced motion is not preferred', () => {
      const result = createInfiniteAnimation(false, mockAnimation, mockTransition)
      expect(result).toEqual({
        animate: mockAnimation,
        transition: mockTransition,
      })
    })

    it('respects accessibility preferences', () => {
      const result = createInfiniteAnimation(true, mockAnimation, mockTransition)
      expect(result).not.toHaveProperty('animate')
      expect(result).not.toHaveProperty('transition')
    })

    it('preserves animation properties when not reducing motion', () => {
      const complexAnimation = {
        x: [0, 100, 0],
        y: [0, -50, 0],
        rotate: [0, 360],
        scale: [1, 1.5, 1],
      }
      const complexTransition = {
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut',
        repeatDelay: 1,
      }

      const result = createInfiniteAnimation(false, complexAnimation, complexTransition)
      expect(result.animate).toEqual(complexAnimation)
      expect(result.transition).toEqual(complexTransition)
    })

    it('handles empty animation objects', () => {
      const result = createInfiniteAnimation(false, {}, {})
      expect(result).toEqual({ animate: {}, transition: {} })
    })

    it('handles null transition gracefully', () => {
      const result = createInfiniteAnimation(false, mockAnimation, {})
      expect(result).toHaveProperty('animate')
      expect(result).toHaveProperty('transition')
    })
  })

  describe('Variant Properties', () => {
    it('all variants have initial and animate properties', () => {
      const variants = [
        fadeInUp,
        fadeIn,
        scaleIn,
        slideInFromTop,
        slideInFromLeft,
        rotateScaleIn,
      ]

      variants.forEach((variant) => {
        expect(variant).toHaveProperty('initial')
        expect(variant).toHaveProperty('animate')
      })
    })

    it('all variants use numeric values for animations', () => {
      const variants = [
        fadeInUp,
        fadeIn,
        scaleIn,
        slideInFromTop,
        slideInFromLeft,
        rotateScaleIn,
      ]

      variants.forEach((variant) => {
        const initial = variant.initial
        const animate = variant.animate

        if (initial) {
          Object.values(initial).forEach((value) => {
            expect(typeof value).toBe('number')
          })
        }

        if (animate) {
          Object.values(animate).forEach((value) => {
            expect(typeof value).toBe('number')
          })
        }
      })
    })
  })

  describe('Consistency', () => {
    it('initial and animate states have matching properties', () => {
      const variants = [
        fadeInUp,
        fadeIn,
        scaleIn,
        slideInFromTop,
        slideInFromLeft,
        rotateScaleIn,
      ]

      variants.forEach((variant) => {
        const initialKeys = Object.keys(variant.initial || {})
        const animateKeys = Object.keys(variant.animate || {})
        expect(initialKeys.sort()).toEqual(animateKeys.sort())
      })
    })

    it('opacity animations go from 0 to 1', () => {
      const opacityVariants = [
        fadeInUp,
        fadeIn,
        scaleIn,
        slideInFromTop,
        slideInFromLeft,
      ]

      opacityVariants.forEach((variant) => {
        if (variant.initial?.hasOwnProperty('opacity')) {
          expect(variant.initial.opacity).toBe(0)
          expect(variant.animate?.opacity).toBe(1)
        }
      })
    })

    it('scale animations normalize to 1', () => {
      const scaleVariants = [scaleIn, rotateScaleIn]

      scaleVariants.forEach((variant) => {
        expect(variant.animate?.scale).toBe(1)
      })
    })

    it('position animations normalize to 0', () => {
      const positionVariants = [
        { variant: fadeInUp, prop: 'y' },
        { variant: slideInFromTop, prop: 'y' },
        { variant: slideInFromLeft, prop: 'x' },
      ]

      positionVariants.forEach(({ variant, prop }) => {
        expect(variant.animate?.[prop as keyof typeof variant.animate]).toBe(0)
      })
    })
  })

  describe('Edge Cases', () => {
    it('createInfiniteAnimation handles undefined animation', () => {
      const result = createInfiniteAnimation(false, undefined as any, {})
      expect(result.animate).toBeUndefined()
    })

    it('createInfiniteAnimation handles undefined transition', () => {
      const result = createInfiniteAnimation(false, {}, undefined as any)
      expect(result.transition).toBeUndefined()
    })

    it('handles boolean toggle correctly', () => {
      const animation = { scale: 1.2 }
      const transition = { duration: 1 }

      const reduced = createInfiniteAnimation(true, animation, transition)
      const normal = createInfiniteAnimation(false, animation, transition)

      expect(Object.keys(reduced).length).toBe(0)
      expect(Object.keys(normal).length).toBeGreaterThan(0)
    })
  })
})