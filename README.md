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

## Screenshots
<img width="1918" height="964" alt="Screenshot 1" src="https://github.com/user-attachments/assets/6014f5f9-28b0-4c74-8809-7420e9142d17" />

<img width="1920" height="1283" alt="Screenshot 2" src="https://github.com/user-attachments/assets/7dffac72-1303-4771-9c18-16774ded5c63" />

<img width="1918" height="964" alt="Screenshot 3" src="https://github.com/user-attachments/assets/63cdeaaa-bfba-4068-a90c-a5e869016d52" />

<img width="1909" height="967" alt="Screenshot 4" src="https://github.com/user-attachments/assets/7865fb43-2ef5-49fe-ba1b-3ae3f3b316c0" />

<img width="1919" height="792" alt="Screenshot 5" src="https://github.com/user-attachments/assets/70fba3f7-39b7-4a57-82fe-6365acd533da" />

<img width="1834" height="805" alt="Screenshot 6" src="https://github.com/user-attachments/assets/83e626bb-15b5-480e-85a7-373a8175ae3c" />







