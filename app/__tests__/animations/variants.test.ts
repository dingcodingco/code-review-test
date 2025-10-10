import {
  fadeInUp,
  fadeIn,
  scaleIn,
  slideInFromTop,
  slideInFromLeft,
  rotateScaleIn,
  createInfiniteAnimation,
} from '../../animations/variants'

describe('Animation Variants', () => {
  describe('fadeInUp', () => {
    it('should have correct initial state', () => {
      expect(fadeInUp.initial).toEqual({ opacity: 0, y: 30 })
    })

    it('should have correct animate state', () => {
      expect(fadeInUp.animate).toEqual({ opacity: 1, y: 0 })
    })

    it('should have both initial and animate properties', () => {
      expect(fadeInUp).toHaveProperty('initial')
      expect(fadeInUp).toHaveProperty('animate')
    })
  })

  describe('fadeIn', () => {
    it('should have correct initial state', () => {
      expect(fadeIn.initial).toEqual({ opacity: 0 })
    })

    it('should have correct animate state', () => {
      expect(fadeIn.animate).toEqual({ opacity: 1 })
    })

    it('should only animate opacity', () => {
      expect(Object.keys(fadeIn.initial || {})).toEqual(['opacity'])
      expect(Object.keys(fadeIn.animate || {})).toEqual(['opacity'])
    })
  })

  describe('scaleIn', () => {
    it('should have correct initial state', () => {
      expect(scaleIn.initial).toEqual({ opacity: 0, scale: 0.5 })
    })

    it('should have correct animate state', () => {
      expect(scaleIn.animate).toEqual({ opacity: 1, scale: 1 })
    })

    it('should animate both opacity and scale', () => {
      expect(scaleIn.initial).toHaveProperty('opacity')
      expect(scaleIn.initial).toHaveProperty('scale')
      expect(scaleIn.animate).toHaveProperty('opacity')
      expect(scaleIn.animate).toHaveProperty('scale')
    })
  })

  describe('slideInFromTop', () => {
    it('should have correct initial state with negative y', () => {
      expect(slideInFromTop.initial).toEqual({ y: -100, opacity: 0 })
    })

    it('should have correct animate state with y at 0', () => {
      expect(slideInFromTop.animate).toEqual({ y: 0, opacity: 1 })
    })

    it('should slide from negative y to 0', () => {
      const initial = slideInFromTop.initial as { y: number }
      const animate = slideInFromTop.animate as { y: number }
      expect(initial.y).toBeLessThan(animate.y)
    })
  })

  describe('slideInFromLeft', () => {
    it('should have correct initial state with negative x', () => {
      expect(slideInFromLeft.initial).toEqual({ opacity: 0, x: -30 })
    })

    it('should have correct animate state with x at 0', () => {
      expect(slideInFromLeft.animate).toEqual({ opacity: 1, x: 0 })
    })

    it('should slide from negative x to 0', () => {
      const initial = slideInFromLeft.initial as { x: number }
      const animate = slideInFromLeft.animate as { x: number }
      expect(initial.x).toBeLessThan(animate.x)
    })
  })

  describe('rotateScaleIn', () => {
    it('should have correct initial state with rotation', () => {
      expect(rotateScaleIn.initial).toEqual({ scale: 0, rotate: -180 })
    })

    it('should have correct animate state', () => {
      expect(rotateScaleIn.animate).toEqual({ scale: 1, rotate: 0 })
    })

    it('should rotate from negative to 0', () => {
      const initial = rotateScaleIn.initial as { rotate: number }
      const animate = rotateScaleIn.animate as { rotate: number }
      expect(initial.rotate).toBeLessThan(animate.rotate)
    })

    it('should scale from 0 to 1', () => {
      const initial = rotateScaleIn.initial as { scale: number }
      const animate = rotateScaleIn.animate as { scale: number }
      expect(initial.scale).toBeLessThan(animate.scale)
    })
  })

  describe('createInfiniteAnimation', () => {
    const mockAnimation = { scale: [1, 1.2, 1] }
    const mockTransition = { duration: 2, repeat: Infinity }

    it('should return empty object when shouldReduce is true', () => {
      const result = createInfiniteAnimation(true, mockAnimation, mockTransition)
      expect(result).toEqual({})
    })

    it('should return animation config when shouldReduce is false', () => {
      const result = createInfiniteAnimation(false, mockAnimation, mockTransition)
      expect(result).toHaveProperty('animate')
      expect(result).toHaveProperty('transition')
    })

    it('should include animation in result when not reduced', () => {
      const result = createInfiniteAnimation(false, mockAnimation, mockTransition)
      expect(result.animate).toEqual(mockAnimation)
    })

    it('should include transition in result when not reduced', () => {
      const result = createInfiniteAnimation(false, mockAnimation, mockTransition)
      expect(result.transition).toEqual(mockTransition)
    })

    it('should respect accessibility preferences', () => {
      const reducedResult = createInfiniteAnimation(true, mockAnimation, mockTransition)
      const normalResult = createInfiniteAnimation(false, mockAnimation, mockTransition)
      
      expect(Object.keys(reducedResult).length).toBe(0)
      expect(Object.keys(normalResult).length).toBeGreaterThan(0)
    })

    it('should handle complex animations', () => {
      const complexAnimation = {
        x: [0, 100, 0],
        y: [0, -50, 0],
        rotate: [0, 180, 360],
      }
      const result = createInfiniteAnimation(false, complexAnimation, mockTransition)
      expect(result.animate).toEqual(complexAnimation)
    })

    it('should handle empty animation object', () => {
      const result = createInfiniteAnimation(false, {}, mockTransition)
      expect(result.animate).toEqual({})
    })
  })

  describe('Variant consistency', () => {
    it('all variants should have initial property', () => {
      const variants = [fadeInUp, fadeIn, scaleIn, slideInFromTop, slideInFromLeft, rotateScaleIn]
      variants.forEach(variant => {
        expect(variant).toHaveProperty('initial')
      })
    })

    it('all variants should have animate property', () => {
      const variants = [fadeInUp, fadeIn, scaleIn, slideInFromTop, slideInFromLeft, rotateScaleIn]
      variants.forEach(variant => {
        expect(variant).toHaveProperty('animate')
      })
    })

    it('all variants should animate to visible state (opacity: 1)', () => {
      const variants = [fadeInUp, fadeIn, scaleIn, slideInFromTop, slideInFromLeft]
      variants.forEach(variant => {
        const animate = variant.animate as any
        expect(animate.opacity).toBe(1)
      })
    })

    it('all position-based variants should reset to 0', () => {
      const positionVariants = [
        { variant: fadeInUp, prop: 'y' },
        { variant: slideInFromTop, prop: 'y' },
        { variant: slideInFromLeft, prop: 'x' },
      ]
      
      positionVariants.forEach(({ variant, prop }) => {
        const animate = variant.animate as any
        expect(animate[prop]).toBe(0)
      })
    })
  })
})