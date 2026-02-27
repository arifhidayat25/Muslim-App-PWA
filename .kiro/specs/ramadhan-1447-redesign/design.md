# Design Document: Ramadhan 1447 H Redesign

## Overview

The Ramadhan 1447 H Redesign is a comprehensive visual and functional update to a Muslim Lifestyle PWA. The design introduces a modern, clean aesthetic centered on a Sand × Olive Green color palette with generous spacing, smooth animations, and new Ramadhan-specific features. The application maintains all existing functionality while enhancing the user experience through improved visual hierarchy, consistent design tokens, and responsive layouts that work seamlessly across all devices.

The redesign is implemented in three phases:
- **Phase 1**: Foundation (Dashboard + BottomNav)
- **Phase 2**: Core Features (Prayer + Quran pages)
- **Phase 3**: Expansion (Remaining pages + new features)

## Architecture

### Design System Architecture

The application uses a hybrid color system combining custom semantic tokens with Tailwind CSS utilities:

```
Semantic Tokens Layer
├── Light Mode
│   ├── Background: sand-50 (#fefdfb)
│   ├── Primary: olive-600 (#556b4a)
│   ├── Border: sand-400 (#d4b896)
│   └── Secondary: sand-100 (#f5f1ed)
├── Dark Mode
│   ├── Background: dark-bg (#1a1a18)
│   ├── Accent: olive-400 (#8fa67a)
│   ├── Text: sand-300 (#c9b8a0)
│   └── Secondary: dark-secondary (#2a2a28)
└── Tailwind CSS Utilities
    └── Extended with semantic token mappings
```

### Component Architecture

The application is organized into three layers:

1. **Presentation Layer**: UI components (Dashboard, Pages, Cards)
2. **Feature Layer**: Feature-specific components (RamadhanBanner, ImsakIftarTimer, etc.)
3. **Data Layer**: State management, local storage, API integration

### Navigation Architecture

```
BottomNav
├── Dashboard (Home)
├── Prayer
├── Quran
├── Ramadhan (New)
├── Doa
├── Dhikr
├── Qibla
├── Calendar
└── Settings
```

## Components and Interfaces

### Color System Component

**Purpose**: Centralized color management for light and dark modes

**Interface**:
```typescript
interface ColorToken {
  light: {
    background: string;
    primary: string;
    border: string;
    secondary: string;
  };
  dark: {
    background: string;
    accent: string;
    text: string;
    secondary: string;
  };
}

interface ThemeContext {
  mode: 'light' | 'dark';
  colors: ColorToken;
  toggleTheme: () => void;
}
```

### RamadhanBanner Component

**Purpose**: Display current Ramadhan day and progress

**Props**:
```typescript
interface RamadhanBannerProps {
  currentDay: number;
  totalDays: number;
  hijriDate: string;
}
```

**Behavior**:
- Displays "Day X of 30" format
- Shows visual progress bar with olive-600 fill and sand-400 background
- Updates daily based on Hijri calendar
- Responsive on all screen sizes

### ImsakIftarTimer Component

**Purpose**: Display countdown timers for Imsak and Iftar

**Props**:
```typescript
interface ImsakIftarTimerProps {
  imsakTime: Date;
  iftarTime: Date;
  timezone: string;
}
```

**Behavior**:
- Displays two countdown timers in HH:MM:SS format
- Updates in real-time every second
- Applies pulse animation (2s infinite)
- Provides visual/audio feedback when times are reached
- Responsive layout

### FastingTracker Component

**Purpose**: Track fasting days during Ramadhan

**Props**:
```typescript
interface FastingTrackerProps {
  fastedDays: number[];
  onToggleDay: (day: number) => void;
}
```

**Behavior**:
- Displays 30-day grid
- Clickable cells toggle fasted/not-fasted state
- Olive-600 for fasted days, sand-400 for non-fasted
- Persists to local storage
- Shows summary count

### TarawihTracker Component

**Purpose**: Track Tarawih prayers (8 or 20 rakaat)

**Props**:
```typescript
interface TarawihTrackerProps {
  rakaatOption: 8 | 20;
  completedNights: number[];
  onToggleNight: (night: number) => void;
  onChangeRakaatOption: (option: 8 | 20) => void;
}
```

**Behavior**:
- Toggle between 8 and 20 rakaat options
- Display grid of nights (8 or 20)
- Clickable cells toggle completed state
- Olive-600 for completed, sand-400 for incomplete
- Persists to local storage
- Shows summary count

### RamadhanPage Component

**Purpose**: Hub for all Ramadhan features

**Structure**:
```
RamadhanPage
├── Header (olive-600, sand-50)
├── RamadhanBanner
├── ImsakIftarTimer
├── FastingTracker
└── TarawihTracker
```

### ZakatCalculatorPage Component

**Purpose**: Calculate Zakat Fitrah and Zakat Maal

**Structure**:
```
ZakatCalculatorPage
├── Header (olive-600, sand-50)
├── Tabs
│   ├── Zakat Fitrah
│   │   ├── Fitrah Rate Input
│   │   ├── Family Size Input
│   │   └── Total Calculation
│   └── Zakat Maal
│       ├── Wealth Input
│       ├── Nisab Threshold
│       └── Zakat Calculation
└── Results Display
```

## Data Models

### Ramadhan Configuration

```typescript
interface RamadhanConfig {
  isEnabled: boolean;
  hijriMonth: number;
  hijriYear: number;
  startDate: Date;
  endDate: Date;
  userOverride: boolean;
}
```

### Prayer Times

```typescript
interface PrayerTimes {
  subuh: string;
  dhuha: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  isha: string;
  imsak: string;
  date: Date;
  location: string;
}
```

### Fasting Data

```typescript
interface FastingData {
  year: number;
  month: number;
  fastedDays: number[];
  lastUpdated: Date;
}
```

### Tarawih Data

```typescript
interface TarawihData {
  year: number;
  month: number;
  rakaatOption: 8 | 20;
  completedNights: number[];
  lastUpdated: Date;
}
```

### Zakat Data

```typescript
interface ZakatFitrahData {
  rate: number;
  familySize: number;
  total: number;
}

interface ZakatMaalData {
  wealth: number;
  nisab: number;
  zakatObligation: number;
}
```

## Correctness Properties

A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.

### Property 1: Light Mode Color Consistency
*For any* UI element in light mode, the element SHALL use only colors from the light mode palette (sand-50, olive-600, sand-400, sand-100)
**Validates: Requirements 1.2**

### Property 2: Dark Mode Color Consistency
*For any* UI element in dark mode, the element SHALL use only colors from the dark mode palette (dark-bg, olive-400, sand-300)
**Validates: Requirements 1.3**

### Property 3: Theme Switching Round Trip
*For any* application state, switching from light to dark mode and back to light mode SHALL restore the original visual appearance
**Validates: Requirements 1.4**

### Property 4: Color Consistency Across Pages
*For any* page in the application, all elements with the same semantic role SHALL use the same color
**Validates: Requirements 1.5**

### Property 5: Border Radius Compliance
*For any* component, the border-radius value SHALL be between 12px and 24px
**Validates: Requirements 2.2**

### Property 6: Transition Duration Consistency
*For any* interactive element, the transition-duration SHALL be 250ms
**Validates: Requirements 2.3**

### Property 7: Spacing Token Usage
*For any* component, spacing values SHALL only use defined tokens (gap-4, gap-6, gap-8, gap-12)
**Validates: Requirements 2.4**

### Property 8: SlideUp Animation Timing
*For any* page transition, the slideUp animation SHALL use 300ms ease-out timing
**Validates: Requirements 2.5**

### Property 9: Pulse Animation Configuration
*For any* time-sensitive element, the pulse animation SHALL use 2s infinite duration
**Validates: Requirements 2.6**

### Property 10: Dashboard Header Colors
*For any* Dashboard page load, the header SHALL display olive-600 color with sand-50 background
**Validates: Requirements 3.1**

### Property 11: RamadhanBanner Presence
*For any* Dashboard page, the RamadhanBanner component SHALL be rendered with current day and progress bar
**Validates: Requirements 3.2**

### Property 12: ImsakIftarTimer Presence
*For any* Dashboard page, the ImsakIftarTimer component SHALL be rendered with both Imsak and Iftar countdowns
**Validates: Requirements 3.3**

### Property 13: BottomNav Color Indicators
*For any* BottomNav state, active indicators SHALL use olive-600 and inactive indicators SHALL use sand-400
**Validates: Requirements 3.4**

### Property 14: Feature Grid Spacing
*For any* Dashboard feature grid, the spacing SHALL be gap-4 (1rem)
**Validates: Requirements 3.5**

### Property 15: Responsive Layout Adaptation
*For any* screen size, the application layout SHALL adapt appropriately without breaking
**Validates: Requirements 3.6**

### Property 16: RamadhanBanner Day Display
*For any* Ramadhan day, the RamadhanBanner SHALL display the correct day number in "Day X of 30" format
**Validates: Requirements 4.1**

### Property 17: RamadhanBanner Progress Bar
*For any* RamadhanBanner component, a progress bar SHALL be rendered
**Validates: Requirements 4.2**

### Property 18: RamadhanBanner Color Scheme
*For any* RamadhanBanner component, the progress fill SHALL use olive-600 and background SHALL use sand-400
**Validates: Requirements 4.3**

### Property 19: RamadhanBanner Responsiveness
*For any* screen size, the RamadhanBanner SHALL adapt layout appropriately
**Validates: Requirements 4.4**

### Property 20: RamadhanBanner Daily Update
*For any* date change, the RamadhanBanner day number SHALL update to reflect the new day
**Validates: Requirements 4.5**

### Property 21: ImsakIftarTimer Imsak Display
*For any* ImsakIftarTimer component, a countdown to Imsak time SHALL be displayed
**Validates: Requirements 5.1**

### Property 22: ImsakIftarTimer Iftar Display
*For any* ImsakIftarTimer component, a countdown to Iftar time SHALL be displayed
**Validates: Requirements 5.2**

### Property 23: ImsakIftarTimer Time Format
*For any* time displayed in ImsakIftarTimer, the format SHALL be HH:MM:SS
**Validates: Requirements 5.3**

### Property 24: ImsakIftarTimer Pulse Animation
*For any* ImsakIftarTimer component, the pulse animation SHALL be applied
**Validates: Requirements 5.4**

### Property 25: ImsakIftarTimer Real-Time Update
*For any* ImsakIftarTimer component, the countdown SHALL decrement every second
**Validates: Requirements 5.5**

### Property 26: ImsakIftarTimer Feedback
*For any* Imsak or Iftar time reached, visual or audio feedback SHALL be triggered
**Validates: Requirements 5.6**

### Property 27: Prayer Page Header Colors
*For any* Prayer page load, the header SHALL display olive-600 color with sand-50 background
**Validates: Requirements 6.1**

### Property 28: Prayer Page Imsak Row Position
*For any* Prayer page, the Imsak row SHALL appear above the Subuh prayer time
**Validates: Requirements 6.2**

### Property 29: Prayer Page Maghrib Label
*For any* Prayer page, the Maghrib prayer SHALL be labeled as "Berbuka"
**Validates: Requirements 6.3**

### Property 30: Prayer Page Card Colors
*For any* prayer time card on Prayer page, the background SHALL be sand-100 with olive accents
**Validates: Requirements 6.4**

### Property 31: Prayer Page Spacing
*For any* Prayer page, spacing values SHALL use gap-4 or gap-6
**Validates: Requirements 6.5**

### Property 32: Prayer Page Dark Mode
*For any* Prayer page in dark mode, colors SHALL be adjusted appropriately
**Validates: Requirements 6.6**

### Property 33: Quran Page Header Colors
*For any* Quran page load, the header SHALL display olive-600 color with sand-50 background
**Validates: Requirements 7.1**

### Property 34: Quran Page Target Banner
*For any* Quran page, a "Target: Juz X" banner SHALL be displayed with the correct Juz number
**Validates: Requirements 7.2**

### Property 35: Quran Page Content Colors
*For any* Quran content on Quran page, the background SHALL be sand-100 with olive accents
**Validates: Requirements 7.3**

### Property 36: Quran Page Spacing
*For any* Quran page, spacing values SHALL be consistent
**Validates: Requirements 7.4**

### Property 37: Quran Page Dark Mode
*For any* Quran page in dark mode, colors SHALL be adjusted appropriately
**Validates: Requirements 7.5**

### Property 38: Ramadhan Auto-Detection
*For any* known Hijri date, the application SHALL correctly detect if it is Ramadhan
**Validates: Requirements 8.1**

### Property 39: Ramadhan Manual Override
*For any* user action to enable/disable Ramadhan mode, the setting SHALL be applied
**Validates: Requirements 8.2**

### Property 40: Ramadhan Features Display
*For any* Ramadhan-enabled state, all Ramadhan features (RamadhanBanner, ImsakIftarTimer, FastingTracker, TarawihTracker) SHALL be displayed
**Validates: Requirements 8.3**

### Property 41: Ramadhan Preference Persistence
*For any* Ramadhan mode preference change, the preference SHALL be persisted in local storage and restored on app reload
**Validates: Requirements 8.4**

### Property 42: Ramadhan Features Consistency
*For any* page in the application, Ramadhan features SHALL be displayed consistently when Ramadhan mode is enabled
**Validates: Requirements 8.5**

### Property 43: Imsak Time Calculation
*For any* Subuh prayer time, the Imsak time SHALL be calculated as 10-15 minutes before Subuh
**Validates: Requirements 9.1**

### Property 44: Iftar Time Calculation
*For any* prayer times, the Iftar time SHALL equal the Maghrib prayer time
**Validates: Requirements 9.2**

### Property 45: Prayer Times API Integration
*For any* available API, prayer times SHALL be fetched from the external API
**Validates: Requirements 9.3**

### Property 46: Prayer Times Fallback
*For any* API failure, a manual input fallback option SHALL be provided
**Validates: Requirements 9.4**

### Property 47: Prayer Times Location Update
*For any* location change, prayer times SHALL be updated for the new location
**Validates: Requirements 9.5**

### Property 48: FastingTracker Grid Size
*For any* FastingTracker component, a 30-day grid SHALL be displayed
**Validates: Requirements 10.1**

### Property 49: FastingTracker Day Toggle
*For any* day cell in FastingTracker, clicking SHALL toggle the fasted state
**Validates: Requirements 10.2**

### Property 50: FastingTracker Color Scheme
*For any* day in FastingTracker, fasted days SHALL use olive-600 and non-fasted days SHALL use sand-400
**Validates: Requirements 10.3**

### Property 51: FastingTracker Data Persistence
*For any* fasting data change, the data SHALL be persisted in local storage and restored on app reload
**Validates: Requirements 10.4**

### Property 52: FastingTracker Summary
*For any* FastingTracker component, the summary count SHALL equal the number of fasted days in the grid
**Validates: Requirements 10.5**

### Property 53: TarawihTracker Rakaat Toggle
*For any* TarawihTracker component, toggling between 8 and 20 rakaat options SHALL work correctly
**Validates: Requirements 11.1**

### Property 54: TarawihTracker Grid Display
*For any* TarawihTracker component, a grid of nights SHALL be displayed
**Validates: Requirements 11.2**

### Property 55: TarawihTracker Night Toggle
*For any* night cell in TarawihTracker, clicking SHALL toggle the completed state
**Validates: Requirements 11.3**

### Property 56: TarawihTracker Color Scheme
*For any* night in TarawihTracker, completed nights SHALL use olive-600 and incomplete nights SHALL use sand-400
**Validates: Requirements 11.4**

### Property 57: TarawihTracker Data Persistence
*For any* Tarawih data change, the data SHALL be persisted in local storage and restored on app reload
**Validates: Requirements 11.5**

### Property 58: TarawihTracker Summary
*For any* TarawihTracker component, the summary count SHALL equal the number of completed nights in the grid
**Validates: Requirements 11.6**

### Property 59: RamadhanPage Feature Display
*For any* RamadhanPage load, all Ramadhan features SHALL be displayed
**Validates: Requirements 12.1**

### Property 60: RamadhanPage Component Inclusion
*For any* RamadhanPage, the RamadhanBanner, ImsakIftarTimer, FastingTracker, and TarawihTracker components SHALL be present
**Validates: Requirements 12.2**

### Property 61: RamadhanPage Color System
*For any* RamadhanPage, headers SHALL use olive-600 and backgrounds SHALL use sand colors
**Validates: Requirements 12.3**

### Property 62: RamadhanPage Responsiveness
*For any* screen size, the RamadhanPage layout SHALL adapt appropriately
**Validates: Requirements 12.4**

### Property 63: RamadhanPage Navigation
*For any* BottomNav, a link to RamadhanPage SHALL be accessible
**Validates: Requirements 12.5**

### Property 64: ZakatCalculatorPage Tab Display
*For any* ZakatCalculatorPage load, both Zakat Fitrah and Zakat Maal tabs SHALL be displayed
**Validates: Requirements 13.1**

### Property 65: ZakatCalculatorPage Fitrah Input
*For any* Zakat Fitrah tab, users SHALL be able to input and edit the Fitrah rate
**Validates: Requirements 13.2**

### Property 66: ZakatCalculatorPage Fitrah Calculation
*For any* Fitrah rate and family size, the total Fitrah SHALL be calculated correctly
**Validates: Requirements 13.3**

### Property 67: ZakatCalculatorPage Maal Input
*For any* Zakat Maal tab, users SHALL be able to input wealth and calculate Zakat obligation
**Validates: Requirements 13.4**

### Property 68: ZakatCalculatorPage Color System
*For any* ZakatCalculatorPage, headers SHALL use olive-600 and backgrounds SHALL use sand colors
**Validates: Requirements 13.6**

### Property 69: Responsive Mobile Layout
*For any* 320px viewport, the application layout SHALL be fully responsive
**Validates: Requirements 14.1, 14.5**

### Property 70: Responsive Tablet Layout
*For any* 768px viewport, the application layout SHALL be fully responsive
**Validates: Requirements 14.1, 14.5**

### Property 71: Responsive Desktop Layout
*For any* 1024px and 1440px viewports, the application layout SHALL be fully responsive
**Validates: Requirements 14.1, 14.5**

### Property 72: Layout Adaptation on Resize
*For any* screen size change, the application layout SHALL adapt appropriately
**Validates: Requirements 14.2**

### Property 73: Light and Dark Mode Support
*For any* application state, both light and dark modes SHALL be available
**Validates: Requirements 15.1**

### Property 74: Dark Mode Color Application
*For any* dark mode state, dark-bg backgrounds, olive-400 accents, and sand-300 text SHALL be applied
**Validates: Requirements 15.2**

### Property 75: Theme Preference Persistence
*For any* theme preference change, the preference SHALL be persisted and restored on app reload
**Validates: Requirements 15.3**

### Property 76: System Theme Fallback
*For any* application load without user theme preference, the system theme preference SHALL be used
**Validates: Requirements 15.4**

### Property 77: Contrast Compliance
*For any* text and background combination, the contrast ratio SHALL meet WCAG AA standards
**Validates: Requirements 15.5**

### Property 78: Interactive Element Transitions
*For any* interactive element, a 250ms transition SHALL be applied
**Validates: Requirements 16.1**

### Property 79: Page Transition Animation
*For any* page transition, the slideUp animation with 300ms ease-out timing SHALL be applied
**Validates: Requirements 16.2**

### Property 80: Timer Pulse Animation
*For any* time-sensitive element, the pulse animation with 2s infinite duration SHALL be applied
**Validates: Requirements 16.3**

### Property 81: Animation Consistency
*For any* animation type, the same animation properties SHALL be used across all instances
**Validates: Requirements 16.4**

### Property 82: Animation Performance
*For any* animation, the frame rate SHALL remain above 60fps
**Validates: Requirements 16.5**

### Property 83: Ramadhan Features Visibility
*For any* page in the application, Ramadhan features SHALL be visible when Ramadhan mode is enabled
**Validates: Requirements 17.1**

### Property 84: Ramadhan Features Non-Conditional
*For any* date, Ramadhan features SHALL not be hidden based on date alone
**Validates: Requirements 17.2**

### Property 85: Ramadhan Mode Settings
*For any* settings access, users SHALL be able to enable/disable Ramadhan mode
**Validates: Requirements 17.3**

### Property 86: Ramadhan Features Prominence
*For any* Ramadhan-enabled state, Ramadhan features SHALL be displayed prominently
**Validates: Requirements 17.4**

### Property 87: Existing Functionality Preservation
*For any* existing feature, the feature SHALL continue to work after the redesign
**Validates: Requirements 17.5**

### Property 88: Existing Pages Presence
*For any* application state, all existing pages (Prayer, Quran, Doa, Dhikr, Qibla, Calendar) SHALL be present
**Validates: Requirements 18.1**

### Property 89: Existing Functionality Maintenance
*For any* existing page, all existing functionality SHALL be preserved
**Validates: Requirements 18.2**

### Property 90: Existing Pages Color Update
*For any* existing page, the new color system SHALL be applied
**Validates: Requirements 18.3**

### Property 91: Backward Compatibility
*For any* existing feature, no breaking changes SHALL be introduced
**Validates: Requirements 18.4**

### Property 92: User Data Compatibility
*For any* user data from previous versions, the data SHALL be compatible with the new version
**Validates: Requirements 18.5**

## Error Handling

### Color System Errors
- Invalid color values: Fall back to default light mode colors
- Missing theme preference: Use system theme preference
- Theme switching failure: Retain current theme and log error

### Component Errors
- Missing prayer times: Display fallback UI with manual input option
- Invalid Hijri date: Use current system date
- Local storage unavailable: Use in-memory storage with warning

### API Errors
- Prayer times API failure: Use manual fallback option
- Location service failure: Use last known location or default location
- Network timeout: Retry with exponential backoff

### Data Validation
- Invalid fasting data: Reset to empty state
- Invalid Tarawih data: Reset to empty state
- Corrupted local storage: Clear and reinitialize

## Testing Strategy

### Unit Testing

Unit tests validate specific examples, edge cases, and error conditions:

1. **Color System Tests**
   - Verify light mode colors are applied correctly
   - Verify dark mode colors are applied correctly
   - Test theme switching functionality
   - Test color persistence

2. **Component Tests**
   - RamadhanBanner: Test day display, progress bar rendering
   - ImsakIftarTimer: Test countdown logic, time format
   - FastingTracker: Test grid rendering, toggle functionality
   - TarawihTracker: Test rakaat toggle, grid rendering
   - RamadhanPage: Test component inclusion
   - ZakatCalculatorPage: Test tab switching, calculations

3. **Data Persistence Tests**
   - Test local storage save/retrieve
   - Test data corruption handling
   - Test migration from old data format

4. **Responsive Design Tests**
   - Test layout at 320px, 768px, 1024px, 1440px viewports
   - Test layout adaptation on resize
   - Test touch interactions on mobile

5. **Dark Mode Tests**
   - Test color application in dark mode
   - Test contrast ratios
   - Test theme persistence

### Property-Based Testing

Property-based tests validate universal properties across all inputs:

1. **Color Consistency Properties**
   - Property 1: Light mode color consistency
   - Property 2: Dark mode color consistency
   - Property 3: Theme switching round trip
   - Property 4: Color consistency across pages

2. **Design Token Properties**
   - Property 5: Border radius compliance
   - Property 6: Transition duration consistency
   - Property 7: Spacing token usage
   - Property 8: SlideUp animation timing
   - Property 9: Pulse animation configuration

3. **Component Behavior Properties**
   - Property 16-20: RamadhanBanner properties
   - Property 21-26: ImsakIftarTimer properties
   - Property 48-52: FastingTracker properties
   - Property 53-58: TarawihTracker properties

4. **Data Persistence Properties**
   - Property 41: Ramadhan preference persistence
   - Property 51: FastingTracker data persistence
   - Property 57: TarawihTracker data persistence
   - Property 75: Theme preference persistence

5. **Calculation Properties**
   - Property 43: Imsak time calculation
   - Property 44: Iftar time calculation
   - Property 66: Zakat Fitrah calculation
   - Property 67: Zakat Maal calculation

6. **Responsive Design Properties**
   - Property 69-72: Responsive layout properties
   - Property 15: Dashboard responsive design
   - Property 19: RamadhanBanner responsiveness
   - Property 62: RamadhanPage responsiveness

### Testing Configuration

- **Minimum iterations**: 100 per property test
- **Test framework**: Jest with fast-check for property-based testing
- **Coverage target**: 80% code coverage
- **Performance target**: 60fps for animations

### Test Organization

- Unit tests: `src/__tests__/unit/`
- Property tests: `src/__tests__/properties/`
- Integration tests: `src/__tests__/integration/`
- E2E tests: `e2e/`

