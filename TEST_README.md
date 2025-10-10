# Test Suite Documentation

This project uses Jest and React Testing Library for comprehensive unit testing of all React components, hooks, and utilities.

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode (useful during development)
npm run test:watch

# Run tests with coverage report
npm run test:coverage
```

## Test Structure

### Components Tests (`app/components/__tests__/`)

#### Guestbook.test.tsx
Comprehensive tests for the Guestbook component covering:
- **Rendering**: All UI elements, form fields, buttons, and initial messages
- **Form Interaction**: User input handling, emoji selection, character counting
- **Form Submission**: Validation, message creation, state management
- **Edge Cases**: Whitespace trimming, maxLength constraints, empty submissions
- **Message Display**: Formatting, timestamps, ordering
- **Multiple Submissions**: State consistency across multiple actions
- **Accessibility**: Label associations, disabled states, focus management
- **User Experience**: Visual feedback, styling consistency

**Total Tests**: 47 test cases

#### LatestVideos.test.tsx
Comprehensive tests for the LatestVideos component covering:
- **Rendering**: Headings, video cards, thumbnails, metadata
- **Video Card Content**: Titles, descriptions, view counts, durations, badges
- **Interactive Behavior**: Hover states, play buttons
- **Video Data Structure**: Order consistency, unique keys
- **Grid Layout**: Responsive design classes
- **External Links**: Security attributes, target behavior
- **Styling**: CSS classes, hover effects, gradients
- **Badge System**: NEW badges, duration badges
- **Content Hierarchy**: Semantic HTML, heading levels
- **Data Integrity**: Field validation, format consistency
- **Accessibility**: Heading hierarchy, link attributes
- **User Actions**: Button interactions, navigation
- **State Management**: Initial state, hover state

**Total Tests**: 34 test cases

#### SubscriberCounter.test.tsx
Comprehensive tests for the SubscriberCounter component covering:
- **Rendering**: Headings, emojis, statistics, indicators
- **Subscriber Count Display**: Number formatting, gradient styling
- **Statistics Section**: Today/weekly stats, grid layout, color coding
- **Visual Design**: Borders, blur effects, gradients, rounded corners
- **Section Layout**: Semantic HTML, padding, centering
- **Content Hierarchy**: Heading levels, text sizing
- **Color Scheme**: Primary/secondary colors, accessibility
- **Responsive Design**: Responsive classes, mobile support
- **Divider Elements**: Border styling, spacing
- **Component Structure**: Positioning, z-index layering
- **Text Formatting**: Font weights, sizes
- **Background Effects**: Overflow handling, gradient overlays
- **Spacing and Layout**: Margins, gaps, alignment
- **Accessibility**: Semantic structure, descriptive text
- **Visual Indicators**: Trend arrows, status display
- **Number Formatting**: Korean locale formatting

**Total Tests**: 40 test cases

### Hooks Tests (`app/hooks/__tests__/`)

#### useReducedMotion.test.tsx
Comprehensive tests for the useReducedMotion hook covering:
- **Initial State**: Default preference detection
- **Event Listener Management**: Setup and cleanup
- **Dynamic Updates**: Real-time preference changes
- **SSR Compatibility**: Server-side rendering support
- **Browser Compatibility**: matchMedia API support
- **Memory Management**: Proper cleanup, leak prevention
- **WCAG Compliance**: Accessibility guidelines adherence

**Total Tests**: 16 test cases

### Utilities Tests (`app/animations/__tests__/`)

#### variants.test.ts
Comprehensive tests for animation variants covering:
- **Individual Variants**: fadeInUp, fadeIn, scaleIn, slideInFromTop, slideInFromLeft, rotateScaleIn
- **createInfiniteAnimation Function**: Reduced motion handling, property preservation
- **Variant Properties**: Structure consistency, type checking
- **Consistency**: Matching properties, standard values
- **Edge Cases**: Undefined values, boolean toggles

**Total Tests**: 32 test cases

## Coverage Goals

The test suite aims for high coverage across:
- **Statements**: >90%
- **Branches**: >85%
- **Functions**: >90%
- **Lines**: >90%

## Testing Best Practices

1. **Descriptive Test Names**: Each test clearly describes what it's testing
2. **Arrange-Act-Assert Pattern**: Tests follow a clear structure
3. **Isolation**: Each test is independent and can run in any order
4. **Comprehensive Coverage**: Tests cover happy paths, edge cases, and error conditions
5. **Accessibility**: Tests verify WCAG compliance and semantic HTML
6. **User-Centric**: Tests focus on user interactions and experiences
7. **Mock Management**: Framer Motion and browser APIs are properly mocked

## Mocking Strategy

### Framer Motion
All framer-motion components are mocked to avoid animation issues in tests while preserving the component structure for testing.

### window.matchMedia
The matchMedia API is mocked to test responsive behavior and accessibility preferences.

## Continuous Integration

These tests are designed to run in CI/CD pipelines and will:
- Detect regressions early
- Ensure code quality
- Validate accessibility standards
- Confirm browser compatibility

## Adding New Tests

When adding new components or features:
1. Create a corresponding test file in the appropriate `__tests__` directory
2. Follow the existing test structure and naming conventions
3. Aim for comprehensive coverage including edge cases
4. Verify accessibility and responsive behavior
5. Update this README with test counts and coverage info

## Test Results Summary

**Total Test Suites**: 5
**Total Tests**: 169
**Coverage**: See coverage report with `npm run test:coverage`