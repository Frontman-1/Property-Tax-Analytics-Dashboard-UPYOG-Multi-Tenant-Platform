# UPYOG Property Tax Analytics Dashboard

Multi-tenant property tax analytics dashboard built for 10 Indian cities, tracking 1,000 properties with KPI cards, charts, and an AI chat feature.

## How to Run

1. `npm install`
2. Create a `.env` file (see below)
3. `npm run dev`
4. Open http://localhost:5173

## Environment Setup

Copy `.env.example` to `.env` and paste your Gemini API key:

```
VITE_GEMINI_API_KEY=your_key_here
```

You can get a free key from https://aistudio.google.com/apikey

> ⚠️ **Important:** Never commit your `.env` file. It's already in `.gitignore`.

## Folder Structure

```
public/
  properties.json       # the main dataset (1000 records)
src/
  components/
    ChatAssistant.jsx   # AI chat using Gemini API
    ComparisonChart.jsx  # recharts bar charts
    KPICard.jsx          # dashboard KPI cards + breakdowns
    ThemeToggle.jsx      # dark/light mode switch
  hooks/
    useProperties.js    # loads and computes stats from properties.json
  constants/
    theme.js            # color tokens for both themes
  App.jsx               # main layout with tabs
  main.jsx              # react entry point
  index.css             # global styles
```

## What it Does

- **Dashboard tab**: KPI cards showing totals, approvals, rejections, collection. Filter by city.
- **City Comparison tab**: Two bar charts comparing all 10 cities side-by-side.
- **AI Assistant tab**: Chat with Gemini about the property data. It knows all the stats.
- **Dark mode**: Toggle between light and dark themes.

## Built With

- React 19 + Vite 8
- Recharts for data visualization
- Google Gemini API for the chat assistant
