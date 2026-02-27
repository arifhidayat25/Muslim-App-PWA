# Implementation Plan: Ramadhan 1447 H Redesign

## Overview

This implementation plan breaks down the Ramadhan 1447 H Redesign into discrete, incremental coding tasks. The plan follows a three-phase approach: Foundation (Dashboard + BottomNav), Core Features (Prayer + Quran), and Expansion (Remaining pages + new features). Each task builds on previous work, with property-based tests validating correctness properties and unit tests covering edge cases.

## Tasks

### Phase 1: Foundation (Dashboard + BottomNav)

- [x] 1. Set up design system and color tokens
  - Create semantic color token definitions for light and dark modes
  - Implement ThemeContext and useTheme hook for theme management
  - Set up Tailwind CSS configuration with custom semantic tokens
  - Create color utility functions for consistent color application
  - _Requirements: 1.2, 1.3, 2.1_

- [x] 1.1 Write property tests for color system
  - **Property 1: Light Mode Color Consistency**
  - **Property 2: Dark Mode Color Consistency**
  - **Validates: Requirements 1.2, 1.3**

- [ ] 2. Update Dashboard header and layout
  - Update Dashboard header to use solid olive-600 with sand-50 background
  - Implement responsive header layout
  - Update feature grid spacing to gap-4
  - _Requirements: 3.1, 3.5_

- [ ] 2.1 Write property tests for Dashboard layout
  - **Property 10: Dashboard Header Colors**
  - **Property 14: Feature Grid Spacing**
  - **Validates: Requirements 3.1, 3.5**

- [ ] 3. Create RamadhanBanner component
  - Implement component to display current Ramadhan day and progress bar
  - Add logic to calculate current Ramadhan day from Hijri calendar
  - Implement progress bar with olive-600 fill and sand-400 background
  - Add responsive styling for all screen sizes
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_

- [ ] 3.1 Write property tests for RamadhanBanner
  - **Property 16: RamadhanBanner Day Display**
  - **Property 17: RamadhanBanner Progress Bar**
  - **Property 18: RamadhanBanner Color Scheme**
  - **Property 19: RamadhanBanner Responsiveness**
  - **Property 20: RamadhanBanner Daily Update**
  - **Validates: Requirements 4.1, 4.2, 4.3, 4.4, 4.5**

- [ ] 4. Create ImsakIftarTimer component
  - Implement countdown timers for Imsak and Iftar times
  - Add real-time update logic (updates every second)
  - Format times in HH:MM:SS format
  - Apply pulse animation (2s infinite)
  - Add feedback mechanism when times are reached
  - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6_

- [ ] 4.1 Write property tests for ImsakIftarTimer
  - **Property 21: ImsakIftarTimer Imsak Display**
  - **Property 22: ImsakIftarTimer Iftar Display**
  - **Property 23: ImsakIftarTimer Time Format**
  - **Property 24: ImsakIftarTimer Pulse Animation**
  - **Property 25: ImsakIftarTimer Real-Time Update**
  - **Property 26: ImsakIftarTimer Feedback**
  - **Validates: Requirements 5.1, 5.2, 5.3, 5.4, 5.5, 5.6**

- [ ] 5. Update BottomNav component
  - Update active indicator color to olive-600
  - Update inactive indicator color to sand-400
  - Add RamadhanPage link to navigation
  - Ensure responsive design on all screen sizes
  - _Requirements: 3.4_

- [ ] 5.1 Write property tests for BottomNav
  - **Property 13: BottomNav Color Indicators**
  - **Validates: Requirements 3.4**

- [ ] 6. Integrate RamadhanBanner and ImsakIftarTimer into Dashboard
  - Add RamadhanBanner component to Dashboard
  - Add ImsakIftarTimer component to Dashboard
  - Ensure proper spacing and layout
  - Test responsive design
  - _Requirements: 3.2, 3.3_

- [ ] 6.1 Write unit tests for Dashboard integration
  - Test RamadhanBanner and ImsakIftarTimer presence
  - Test component spacing and layout
  - Test responsive behavior

- [ ] 7. Checkpoint - Ensure Phase 1 tests pass
  - Ensure all unit and property tests pass
  - Verify responsive design on mobile, tablet, desktop
  - Ask the user if questions arise

### Phase 2: Core Features (Prayer + Quran)

- [ ] 8. Update Prayer page with new design system
  - Update header to solid olive-600 with sand-50 background
  - Add Imsak row above Subuh prayer time
  - Label Maghrib prayer as "Berbuka"
  - Update all prayer time cards to sand-100 backgrounds with olive accents
  - Apply consistent spacing (gap-4, gap-6)
  - Implement dark mode support
  - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, 6.6_

- [ ] 8.1 Write property tests for Prayer page
  - **Property 27: Prayer Page Header Colors**
  - **Property 28: Prayer Page Imsak Row Position**
  - **Property 29: Prayer Page Maghrib Label**
  - **Property 30: Prayer Page Card Colors**
  - **Property 31: Prayer Page Spacing**
  - **Property 32: Prayer Page Dark Mode**
  - **Validates: Requirements 6.1, 6.2, 6.3, 6.4, 6.5, 6.6**

- [ ] 9. Implement Imsak and Iftar time calculation
  - Create utility function to calculate Imsak (10-15 minutes before Subuh)
  - Create utility function to calculate Iftar (equals Maghrib time)
  - Integrate with prayer times API
  - Implement manual fallback option for API failures
  - _Requirements: 9.1, 9.2, 9.3, 9.4_

- [ ] 9.1 Write property tests for time calculations
  - **Property 43: Imsak Time Calculation**
  - **Property 44: Iftar Time Calculation**
  - **Property 45: Prayer Times API Integration**
  - **Property 46: Prayer Times Fallback**
  - **Validates: Requirements 9.1, 9.2, 9.3, 9.4**

- [ ] 10. Update Quran page with new design system
  - Update header to solid olive-600 with sand-50 background
  - Add "Target: Juz X" banner with current day's target Juz
  - Update all Quran content to sand-100 backgrounds with olive accents
  - Apply consistent spacing
  - Implement dark mode support
  - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_

- [ ] 10.1 Write property tests for Quran page
  - **Property 33: Quran Page Header Colors**
  - **Property 34: Quran Page Target Banner**
  - **Property 35: Quran Page Content Colors**
  - **Property 36: Quran Page Spacing**
  - **Property 37: Quran Page Dark Mode**
  - **Validates: Requirements 7.1, 7.2, 7.3, 7.4, 7.5**

- [ ] 11. Implement Ramadhan detection and configuration
  - Create utility to detect Ramadhan using Hijri calendar
  - Implement user override option in settings
  - Store Ramadhan preference in local storage
  - Create RamadhanContext for global state management
  - _Requirements: 8.1, 8.2, 8.4_

- [ ] 11.1 Write property tests for Ramadhan detection
  - **Property 38: Ramadhan Auto-Detection**
  - **Property 39: Ramadhan Manual Override**
  - **Property 41: Ramadhan Preference Persistence**
  - **Validates: Requirements 8.1, 8.2, 8.4**

- [ ] 12. Implement feature visibility logic
  - Create logic to display Ramadhan features when Ramadhan is enabled
  - Ensure features are not conditionally hidden based on date
  - Display features consistently across all pages
  - _Requirements: 8.3, 8.5, 17.1, 17.2_

- [ ] 12.1 Write property tests for feature visibility
  - **Property 40: Ramadhan Features Display**
  - **Property 42: Ramadhan Features Consistency**
  - **Property 83: Ramadhan Features Visibility**
  - **Property 84: Ramadhan Features Non-Conditional**
  - **Validates: Requirements 8.3, 8.5, 17.1, 17.2**

- [ ] 13. Checkpoint - Ensure Phase 2 tests pass
  - Ensure all unit and property tests pass
  - Verify Prayer and Quran pages display correctly
  - Verify Ramadhan detection and feature visibility
  - Ask the user if questions arise

### Phase 3: Expansion (New Features + Polish)

- [ ] 14. Create FastingTracker component
  - Implement 30-day grid for tracking fasting days
  - Add click functionality to toggle fasted/not-fasted state
  - Apply olive-600 for fasted days, sand-400 for non-fasted
  - Implement local storage persistence
  - Add summary showing total fasted days
  - _Requirements: 10.1, 10.2, 10.3, 10.4, 10.5_

- [ ] 14.1 Write property tests for FastingTracker
  - **Property 48: FastingTracker Grid Size**
  - **Property 49: FastingTracker Day Toggle**
  - **Property 50: FastingTracker Color Scheme**
  - **Property 51: FastingTracker Data Persistence**
  - **Property 52: FastingTracker Summary**
  - **Validates: Requirements 10.1, 10.2, 10.3, 10.4, 10.5**

- [ ] 15. Create TarawihTracker component
  - Implement toggle between 8 and 20 rakaat options
  - Create grid showing completed Tarawih nights
  - Add click functionality to toggle completed state
  - Apply olive-600 for completed, sand-400 for incomplete
  - Implement local storage persistence
  - Add summary showing total completed nights
  - _Requirements: 11.1, 11.2, 11.3, 11.4, 11.5, 11.6_

- [ ] 15.1 Write property tests for TarawihTracker
  - **Property 53: TarawihTracker Rakaat Toggle**
  - **Property 54: TarawihTracker Grid Display**
  - **Property 55: TarawihTracker Night Toggle**
  - **Property 56: TarawihTracker Color Scheme**
  - **Property 57: TarawihTracker Data Persistence**
  - **Property 58: TarawihTracker Summary**
  - **Validates: Requirements 11.1, 11.2, 11.3, 11.4, 11.5, 11.6**

- [ ] 16. Create RamadhanPage hub
  - Create new page component for Ramadhan hub
  - Integrate RamadhanBanner component
  - Integrate ImsakIftarTimer component
  - Integrate FastingTracker component
  - Integrate TarawihTracker component
  - Apply new color system (olive-600 headers, sand backgrounds)
  - Ensure responsive design
  - Add to BottomNav
  - _Requirements: 12.1, 12.2, 12.3, 12.4, 12.5_

- [ ] 16.1 Write property tests for RamadhanPage
  - **Property 59: RamadhanPage Feature Display**
  - **Property 60: RamadhanPage Component Inclusion**
  - **Property 61: RamadhanPage Color System**
  - **Property 62: RamadhanPage Responsiveness**
  - **Property 63: RamadhanPage Navigation**
  - **Validates: Requirements 12.1, 12.2, 12.3, 12.4, 12.5**

- [ ] 17. Create ZakatCalculatorPage
  - Create new page with two tabs: Zakat Fitrah and Zakat Maal
  - Implement Zakat Fitrah tab with rate input and family size input
  - Implement Fitrah calculation logic
  - Implement Zakat Maal tab with wealth input
  - Implement Zakat Maal calculation logic
  - Display results in clear format
  - Apply new color system
  - _Requirements: 13.1, 13.2, 13.3, 13.4, 13.6_

- [ ] 17.1 Write property tests for ZakatCalculatorPage
  - **Property 64: ZakatCalculatorPage Tab Display**
  - **Property 65: ZakatCalculatorPage Fitrah Input**
  - **Property 66: ZakatCalculatorPage Fitrah Calculation**
  - **Property 67: ZakatCalculatorPage Maal Input**
  - **Property 68: ZakatCalculatorPage Color System**
  - **Validates: Requirements 13.1, 13.2, 13.3, 13.4, 13.6**

- [ ] 18. Update remaining pages (Doa, Dhikr, Qibla, Calendar)
  - Apply new color system to all remaining pages
  - Update headers to olive-600 with sand-50 background
  - Update content backgrounds to sand-100 with olive accents
  - Apply consistent spacing (gap-4, gap-6)
  - Implement dark mode support
  - _Requirements: 18.1, 18.3_

- [ ] 18.1 Write unit tests for remaining pages
  - Test color application on all pages
  - Test dark mode support
  - Test responsive design

- [ ] 19. Implement responsive design across all pages
  - Test and validate layout at 320px, 768px, 1024px, 1440px viewports
  - Ensure layout adapts appropriately on screen size changes
  - Verify touch interactions work on mobile
  - _Requirements: 14.1, 14.2, 14.5_

- [ ] 19.1 Write property tests for responsive design
  - **Property 69: Responsive Mobile Layout**
  - **Property 70: Responsive Tablet Layout**
  - **Property 71: Responsive Desktop Layout**
  - **Property 72: Layout Adaptation on Resize**
  - **Validates: Requirements 14.1, 14.2, 14.5**

- [ ] 20. Implement dark mode support across all pages
  - Ensure all pages support dark mode
  - Verify color contrast meets WCAG AA standards
  - Test theme switching functionality
  - Persist theme preference
  - _Requirements: 15.1, 15.2, 15.3, 15.4, 15.5_

- [ ] 20.1 Write property tests for dark mode
  - **Property 73: Light and Dark Mode Support**
  - **Property 74: Dark Mode Color Application**
  - **Property 75: Theme Preference Persistence**
  - **Property 76: System Theme Fallback**
  - **Property 77: Contrast Compliance**
  - **Validates: Requirements 15.1, 15.2, 15.3, 15.4, 15.5**

- [ ] 21. Implement animations and transitions
  - Apply 250ms transitions to all interactive elements
  - Apply slideUp animation (300ms ease-out) to page transitions
  - Apply pulse animation (2s infinite) to time-sensitive elements
  - Ensure animations are consistent across all pages
  - Verify animations don't negatively impact performance
  - _Requirements: 16.1, 16.2, 16.3, 16.4, 16.5_

- [ ] 21.1 Write property tests for animations
  - **Property 78: Interactive Element Transitions**
  - **Property 79: Page Transition Animation**
  - **Property 80: Timer Pulse Animation**
  - **Property 81: Animation Consistency**
  - **Property 82: Animation Performance**
  - **Validates: Requirements 16.1, 16.2, 16.3, 16.4, 16.5**

- [ ] 22. Implement prayer times location update
  - Add location service integration
  - Update prayer times when location changes
  - Implement location fallback options
  - _Requirements: 9.5_

- [ ] 22.1 Write property tests for location updates
  - **Property 47: Prayer Times Location Update**
  - **Validates: Requirements 9.5**

- [ ] 23. Implement Ramadhan mode settings
  - Add Ramadhan mode toggle in settings
  - Allow users to enable/disable Ramadhan features
  - Display features prominently when enabled
  - _Requirements: 17.3, 17.4_

- [ ] 23.1 Write property tests for Ramadhan settings
  - **Property 85: Ramadhan Mode Settings**
  - **Property 86: Ramadhan Features Prominence**
  - **Validates: Requirements 17.3, 17.4**

- [ ] 24. Verify existing functionality preservation
  - Test all existing pages and features
  - Verify no breaking changes
  - Test backward compatibility with user data
  - _Requirements: 17.5, 18.1, 18.2, 18.4, 18.5_

- [ ] 24.1 Write property tests for backward compatibility
  - **Property 87: Existing Functionality Preservation**
  - **Property 88: Existing Pages Presence**
  - **Property 89: Existing Functionality Maintenance**
  - **Property 91: Backward Compatibility**
  - **Property 92: User Data Compatibility**
  - **Validates: Requirements 17.5, 18.1, 18.2, 18.4, 18.5**

- [ ] 25. Final checkpoint - Ensure all tests pass
  - Ensure all unit and property tests pass
  - Verify all pages display correctly
  - Verify responsive design on all screen sizes
  - Verify dark mode support
  - Verify animations and transitions
  - Ask the user if questions arise

## Notes

- All tasks are required for comprehensive testing and implementation
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties
- Unit tests validate specific examples and edge cases
- All tasks use TypeScript for type safety
- Design tokens and color system are foundational and must be completed first
- Phase 1 must be completed before Phase 2
- Phase 2 must be completed before Phase 3

