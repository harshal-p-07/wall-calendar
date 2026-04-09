# Wall Calendar Pro

An interactive wall calendar built with React featuring:
- Custom `useDateRange` hook with `useReducer`
- Keyboard navigation (Arrow / Shift+Arrow / Enter / Escape)
- Compound component architecture with Context API
- Dynamic month themes (hero image + accent colour per month)
- Dark / Light mode toggle
- Responsive layout (mobile + desktop)
- Holiday markers
- Notes attached to selected date ranges

## Project Structure

```
src/
├── App.js                        # Root component
├── index.js                      # React entry point
├── context/
│   └── CalendarContext.js        # Single source of truth (Context + Provider)
├── hooks/
│   ├── useDateRange.js           # Range state — useReducer + memoised selectors
│   └── useKeyboardRange.js       # Keyboard navigation hook
├── components/
│   ├── CalendarSpirals.js        # Decorative spiral binding
│   ├── CalendarImage.js          # Hero image panel
│   ├── CalendarMonth.js          # Month header + navigation
│   ├── CalendarNotes.js          # Notes panel, Save button, Notes list
│   ├── CalendarGrid.js           # Date grid with range selection
│   ├── ThemeToggle.js            # Dark/Light toggle
│   └── KeyboardHint.js           # Keyboard shortcut footer
├── data/
│   └── constants.js              # HOLIDAYS, MONTH_THEMES
└── utils/
    └── dateUtils.js              # Pure date helper functions
```

## How to Run

### Prerequisites
- Node.js (v16 or higher) — download from https://nodejs.org

### Steps

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm start
```

Browser opens automatically at http://localhost:3000

### Build for production

```bash
npm run build
```

## Usage

| Action               | How                          |
|----------------------|------------------------------|
| Select date range    | Click start date, click end  |
| Cancel selection     | Click same date again        |
| Clear range          | Press Escape or click ✕      |
| Keyboard navigation  | Arrow keys to move focus     |
| Extend range         | Shift + Arrow keys           |
| Select focused date  | Enter key                    |
| Navigate months      | ‹ › buttons                  |
| Toggle dark mode     | 🌙 Dark / ☀ Light button     |
| Save a note          | Type in Notes panel → Save   |
