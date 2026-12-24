import courseraLogo from './assets/certificates/Coursera.png'
import resumePDF from './assets/certificates/Ajaiah_Darlington_Resume.pdf'
import shotBasketballHome from './assets/screenshots/basketball_home.webp'
import shotBasketballCompare from './assets/screenshots/basketball_compare.webp'
import shotBasketballScouting from './assets/screenshots/basketball_scouting.webp'
import shotCfpbSignal from './assets/screenshots/cfpb_signal.webp'
import shotCfpbService from './assets/screenshots/cfpb_service.webp'
import shotCfpbOverview from './assets/screenshots/cfpb_overview.webp'
import shotScoutingLineup from './assets/screenshots/scouting_lineup.webp'
import shotScoutingPlayer from './assets/screenshots/scouting_player.webp'
import shotScoutingMatchup from './assets/screenshots/scouting_matchup.webp'
import shotHealthcare from './assets/screenshots/healthcare_dashboard.png'
import shotHoldingsHome from './assets/screenshots/holdings_home.webp'
import shotHoldingsWorkbench from './assets/screenshots/holdings_workbench.webp'

// Served from public/ so the address stays the same between builds.
const cfpbReport = `${process.env.PUBLIC_URL}/cfpb-complaints-report.pdf`

export const about = {
  name: 'Ajaiah Darlington',
  role: 'Data Analyst & Analytics Engineer',
  intro:
    'I build the pipelines, models, and dashboards that turn raw data into decisions people can act on. My projects run from Medicare claims to NBA box scores, and six of them are live for you to try below.',
  description:
    "I believe the best outcomes come from having as much information as possible, avoiding unnecessary risk, and applying real domain knowledge without wasting effort getting there. That philosophy led me to data. I use my technical skills to build pipelines, models, and systems that apply this thinking to real problems, in healthcare, finance, and sports, turning raw information into something people can act on with confidence.",
  highlights: [
    { value: '1.09M', label: 'NBA player-games modeled across 47 seasons' },
    { value: '116K', label: 'Medicare patients analyzed for cost and readmission risk' },
    { value: '9 of 9', label: 'U.S. recessions since 1959 flagged by my risk signal' },
    { value: '17M', label: 'consumer complaints sorted into signal and noise' }
  ],
  resume: resumePDF,
  social: {
    github: 'https://github.com/Ajaiah-D',
    linkedin: 'https://www.linkedin.com/in/ajaiah-darlington-aba9b618b/'
  },
}

export const experience = [
  {
    role: 'Data Operations Specialist',
    company: 'Amalgamated Life Insurance Company',
    location: 'White Plains, NY',
    dates: 'Sep 2025 - Present',
    current: true,
    points: [
      'Built Excel macros and mail-merge templates that automate data entry and formatting for the team\'s recurring correspondence. They\'re reusable, so new examiners can be added without breaking anything.',
      'Validate and reconcile records across internal systems, tracking down discrepancies and correcting them.',
      'Run a weekly report from database exports to find outstanding items and process the follow-ups.'
    ]
  },
  {
    role: 'Data Analyst',
    company: 'IBM',
    location: 'New York, NY',
    dates: 'Sep 2022 - May 2024',
    summary: 'Co-op role while finishing my computer science degree.',
    points: [
      'Rebuilt a multi-day manual reporting process as an automated Python and SQL workflow. Reports went out the same day, without the recurring inconsistencies the manual process introduced.',
      'Wrote a Bash script that restored key Splunk services after system reboots, cutting recovery time from 7.5 to 3 minutes.',
      'Wrote and optimized SQL to pull, transform and validate data from multiple source systems, building the datasets behind scheduled Power BI refreshes.',
      'Traced reporting discrepancies from dashboards back to source data, fixed the root causes and documented the fixes.',
      'Designed and maintained Power BI and Tableau dashboards presented to leadership across 6+ cross-functional teams.'
    ]
  }
]

export const projects = [
  {
    name: 'Basketball Intelligence Platform',
    summary:
      '47 seasons of NBA data you can search, compare and scout with. Its game predictor picked 66.2% of winners across 25,571 past games in a backtest.',
    description:
      'An NBA stats platform covering 47 seasons and about 1.09 million player games, stored in DuckDB and modeled with dbt. You can search any player, compare two from any era on scoring, advanced and defensive stats, and find who plays most like him. Team scouting pages show how a team plays and which opponents can punish its weak spots. The game predictor picked 66.2% of winners across 25,571 past games in a backtest, and an arcade turns the data into guessing and team-building games. 183 data checks and more than 1,300 tests guard it, and a daily job keeps it current.',
    stack: ['Python', 'DuckDB', 'dbt', 'Streamlit', 'Plotly', 'nba_api', 'scikit-learn', 'pytest', 'Docker'],
    images: [
      { src: shotBasketballHome, alt: 'Basketball IQ home page for the 2026-27 season: the full menu, the San Antonio Spurs with the best record at 25-6, and league leaders in points, rebounds, assists and 3-pointers' },
      { src: shotBasketballCompare, alt: 'Compare tab with Luka Doncic and Victor Wembanyama side by side on 12 defensive stats, each shown as a percentile bar' },
      { src: shotBasketballScouting, alt: 'Team scouting page listing what the San Antonio Spurs do well on offense and what they stop well on defense, with league ranks' }
    ],
    sourceCode: 'https://github.com/Ajaiah-D/basketball-intelligence-platform',
    livePreview: 'https://basketball-intelligence-platform.streamlit.app/'
  },
  {
    name: 'CFPB Complaint Analytics',
    summary:
      '17 million consumer complaints, sorted into real customer problems and bulk filing. Big banks closed 26.6% of complaints with relief, and fintechs closed 9.1%.',
    description:
      'A Power BI report on 17 million consumer complaints from 2021 to 2026, built to separate real customer problems from bulk filing. About 90% of the growth from 2022 to 2025 came from credit reporting. On bank and fintech products, big banks closed 26.6% of complaints with relief and fintechs closed 9.1%. The three-page report tracks volume, how each company responds next to its peers, and how much of the boom is noise. The data is modeled in DuckDB and dbt behind 71 data checks.',
    stack: ['Power BI', 'SQL', 'dbt', 'DuckDB', 'Python'],
    images: [
      { src: shotCfpbSignal, alt: 'Power BI line chart of complaint growth since 2021-22: all complaints reach 1,158 on an index of 100 while the filtered signal reaches 318' },
      { src: shotCfpbService, alt: 'Power BI table comparing ten banks and fintechs with their peer group on timely response and relief, with the relief gap shaded green or red' },
      { src: shotCfpbOverview, alt: 'Power BI overview page: 903,173 bank and fintech complaints by month, growth by company and the ten most common issues' }
    ],
    sourceCode: null,
    livePreview: cfpbReport,
    liveLabel: 'View report'
  },
  {
    name: 'Healthcare Claims Analytics',
    summary:
      'What drives Medicare cost, and who is back in the hospital within 30 days. The top 10% of patient-years account for 62% of spending.',
    description:
      'An analysis of synthetic Medicare claims for about 116,000 patients over three years, including 5.5 million prescription records, looking at what drives cost and who ends up back in the hospital within 30 days. Spending is concentrated, with the top 10% of patient-years accounting for 62% of the total. The most expensive pair of conditions, heart failure plus COPD, averages about nine times as much per year as having neither. The results feed a public Tableau dashboard, with the data work done in SQL and Python.',
    stack: ['Python', 'pandas', 'SQL', 'SQLite', 'Jupyter Notebooks', 'Tableau', 'pytest'],
    images: [
      { src: shotHealthcare, position: 'left top', alt: 'Healthcare claims Tableau dashboard charting spending tiers, top chronic conditions and readmission risk' }
    ],
    sourceCode: 'https://github.com/Ajaiah-D/Healthcare-Claims-Analytics',
    livePreview: 'https://public.tableau.com/app/profile/ajaiah.darlington/viz/HealthcareClaimsAnalyticsDashboard_17777471179890/HealthcareClaims-Summary'
  },
  {
    name: 'Holdings: Portfolio Risk Analysis',
    summary:
      'Enter what you own, see where the risk really sits, and move a slider to test a change before you make it.',
    description:
      'Enter what you own and Holdings shows how your portfolio has done against the market, where the risk sits, and what would change if you moved money around. It covers 520+ S&P 500 stocks, ETFs and index funds. A workbench gives every holding a slider and updates 22 measures as you move them, from Sharpe ratio to value at risk, each with a plain-English explanation and its formula. It also suggests better weightings and runs Monte Carlo simulations of future outcomes. Prices update every weekday through GitHub Actions, and 320 automated tests check the math and the app.',
    stack: ['Python', 'Streamlit', 'Plotly', 'pandas', 'NumPy', 'SQLite', 'GitHub Actions', 'pytest'],
    images: [
      { src: shotHoldingsHome, alt: 'Holdings home page: a sample portfolio worth $38,473 charted against the same money in SPY, with insights on risk and headline numbers' },
      { src: shotHoldingsWorkbench, alt: 'Holdings workbench: a slider for each holding beside total return, volatility, Sharpe ratio and diversification score' }
    ],
    sourceCode: 'https://github.com/Ajaiah-D/Portfolio-Risk-Analysis',
    livePreview: 'https://portfolio-risk-insights.streamlit.app/'
  },
  {
    name: 'Scouting Hub',
    summary:
      'Search about 17,300 soccer players, or pick two teams and see where each is weak, with the evidence behind it. Built with Thomas Tsangou.',
    description:
      'A live scouting app for soccer players and teams, built with Thomas Tsangou. It covers about 17,300 players across 19 leagues, stored in Google BigQuery. Player pages rank a player\'s per-90 stats against others in his role and find his closest matches by style and position. Team pages cover 16 of those leagues and show the most regular eleven on a pitch, the season match by match, and the weaknesses that held up when I tested them. Pick an opponent and the matchup page shows how each side can hurt the other, who to watch, and the evidence behind it.',
    stack: ['Python', 'pandas', 'NumPy', 'BeautifulSoup', 'BigQuery', 'Google Cloud Storage', 'Streamlit', 'Plotly', 'Docker'],
    images: [
      { src: shotScoutingLineup, alt: 'Scouting Hub team page for Arsenal in 2025-26: the most regular eleven on a pitch with player photos, where chances come from, and one bar per match for the season' },
      { src: shotScoutingMatchup, alt: 'Matchup page for Arsenal against Tottenham: how each team can hurt the other, with the players to watch and strong evidence labels' },
      { src: shotScoutingPlayer, alt: 'Players page opening on Lamine Yamal as the top performer of 2025-26, with season totals and percentile bars for what he does best' }
    ],
    sourceCode: 'https://github.com/M4G1C14N5/scouting-report',
    livePreview: 'https://fae.camuedlabs.org'
  },
  {
    name: 'FRED Economic Indicators Pipeline',
    summary:
      '160+ Federal Reserve series pulled every day, with a recession signal that caught all 9 U.S. recessions since 1959 in a backtest, two of them only after they began.',
    description:
      'An automated pipeline that pulls 160+ economic data series from the Federal Reserve every day, covering national measures like inflation and interest rates plus unemployment, home prices, and income for all 50 states. Its recession warning signal caught all 9 U.S. recessions since 1959 in a backtest, though two were flagged only after they had begun and the thresholds were tuned on that same history. The dashboard writes its own plain-English monthly summary and can show what the data looked like on any past date. A daily GitHub Actions job stores the data in AWS S3 and builds it with Python and dbt.',
    stack: ['Python', 'dbt', 'DuckDB', 'AWS S3', 'GitHub Actions', 'Streamlit', 'Plotly', 'pandas'],
    sourceCode: 'https://github.com/Ajaiah-D/Economic-Indicators-Pipeline',
    livePreview: 'https://economic-indicators-pipeline.streamlit.app/'
  },
  {
    name: 'Soccer Media Benchmarking Dashboard',
    summary:
      'Five soccer YouTube channels compared on reach, posting volume and engagement, through BigQuery and dbt.',
    description:
      'A pipeline that compares five major soccer YouTube channels (B/R Football, CBS Sports Golazo, The Athletic FC, Tifo Football, Copa90) on reach, posting volume and engagement. It pulls channel stats and every upload from the last 100 days through the YouTube Data API into Google BigQuery, models them with dbt behind 19 data checks, and shows the results in a Streamlit dashboard. In a November 2026 snapshot of 1,746 recent uploads, Tifo\'s typical video drew 327,000 views, 29 times B/R Football\'s, while CBS Sports Golazo posted almost 100 videos a week and B/R had the most engaged audience, with likes and comments equal to 3.5% of views.',
    stack: ['Python', 'YouTube Data API', 'BigQuery', 'dbt', 'SQL', 'Streamlit', 'Plotly', 'pytest'],
    sourceCode: 'https://github.com/Ajaiah-D/soccer-media-benchmarking',
    livePreview: 'https://soccer-media-benchmarking.streamlit.app/'
  },
  {
    name: 'Cross-League Player Value Translation Engine',
    summary:
      'How a soccer player\'s output changes after moving leagues, learned from 1,871 real transfers.',
    description:
      'A model that estimates how a soccer player\'s output changes after a move to a different league, built for scouts weighing a signing from a lower division. It follows 1,871 real transfers by 1,460 players across nine leagues, adjusts for age, and puts every league on one scale (Premier League 1.36, MLS 1.00, MLS NEXT Pro 0.58). On 372 held-out moves between U.S. leagues, its projections tracked what players actually did (rank correlation 0.58, well beyond shuffled results). It also found that 54% of players moving up from MLS NEXT Pro to MLS never reached 450 minutes there.',
    stack: ['Python', 'pandas', 'NumPy', 'rapidfuzz', 'Selenium', 'Pydantic', 'uv', 'pytest'],
    sourceCode: 'https://github.com/Ajaiah-D/soccer-translation',
    livePreview: null
  },
  {
    name: 'Kroos: Local AI Assistant',
    summary:
      'A private AI assistant that runs on my own computer and handles my tasks, reminders and daily briefings.',
    description:
      'A personal AI assistant that runs on my own computer, so my conversations never go to an outside AI service. I talk to it through Discord to manage tasks, habits and reminders, and it syncs with my Google Calendar. It posts a market briefing every weekday, a sports briefing every day and a politics briefing every week, built from Congress.gov, the Federal Register and seven news outlets. It also flags unusual stock moves and checks that my live apps are running. Local AI models can\'t take actions on their own, so I built the layer that turns their replies into real actions.',
    stack: ['Python', 'Ollama', 'Gemma 4 12B', 'discord.py', 'SQLite', 'APScheduler', 'yfinance', 'Google Calendar API'],
    sourceCode: null,
    livePreview: null
  }
]

export const degrees = [
  {
    degree: 'Bachelor of Arts in Computer Science, Minor in Mathematics',
    school: 'CUNY Hunter College',
    year: '2025'
  },
  {
    degree: 'Associates in Information Systems',
    school: 'CUNY New York City College of Technology',
    year: '2020'
  }
]

export const certificates = [
  {
    title: 'Financial Markets',
    issuer: 'Coursera / Yale',
    image: courseraLogo,
    link: 'https://coursera.org/share/63146e50ba60538be607985419ec060e'
  },
  {
    title: 'Introduction to Data Engineering',
    issuer: 'Coursera',
    image: courseraLogo,
    link: 'https://coursera.org/share/9d7e9ad967679aeafb2141d74e7fe069'
  },
  {
    title: 'Google Data Analytics',
    issuer: 'Google / Coursera',
    image: courseraLogo,
    link: null
  }
]

export const contact = {
  email: 'ajaiahdarlington07@gmail.com',
}