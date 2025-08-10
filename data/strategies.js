/**
 * Well‑documented asset‑allocation strategies.
 * Each entry: id, name, risk, description, expectedReturn, expectedVolatility, learnLinks, researchLinks, assetAllocation[]
 * assetAllocation: { assetClass, weight }  (weight 0–1)
 */
const strategies = [
  {
    id: 'permanent',
    name: 'Permanent Portfolio',
    risk: 'low',
    description:
      'Harry Browne’s simple diversification: 25% each in stocks, long‑term bonds, cash‑like bills, and gold to weather prosperity, inflation, recession and deflation.',
    expectedReturn: '6–8% p.a. (historical backtests)',
    expectedVolatility: '5–8% p.a.',
    learnLinks: [
      { label: 'Permanent Portfolio (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Fail-Safe_Investing' }
    ],
    researchLinks: [
      { label: 'Background: Permanent Portfolio performance (Investopedia)', url: 'https://www.investopedia.com/terms/p/permanent-portfolio.asp' }
    ],
    assetAllocation: [
      { assetClass: 'Global Stocks',    weight: 0.25 },
      { assetClass: 'Long‑Term Bonds',  weight: 0.25 },
      { assetClass: 'Cash‑like Bills',  weight: 0.25 },
      { assetClass: 'Gold',             weight: 0.25 }
    ]
  },
  {
    id: 'all_weather',
    name: 'All‑Weather (Risk Parity‑style)',
    risk: 'moderate',
    description:
      'Risk‑balanced mix popularized by Bridgewater: diversify across economic regimes with equities, long/intermediate bonds, gold and broad commodities.',
    expectedReturn: '6–9% p.a. (targeted)',
    expectedVolatility: '6–10% p.a. (unlevered)',
    learnLinks: [
      { label: 'Risk parity overview (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Risk_parity' }
    ],
    researchLinks: [
      { label: 'Intro to Risk Parity (Kazemi, UMass PDF)', url: 'https://people.umass.edu/~kazemi/An%20Introduction%20to%20Risk%20Parity.pdf' }
    ],
    assetAllocation: [
      { assetClass: 'Global Stocks',     weight: 0.30 },
      { assetClass: 'Long‑Term Bonds',   weight: 0.40 },
      { assetClass: 'Aggregate Bonds',   weight: 0.15 },
      { assetClass: 'Gold',              weight: 0.075 },
      { assetClass: 'Broad Commodities', weight: 0.075 }
    ]
  },
  // Lazy Portfolio (classic two‑fund style)
  {
    id: 'lazy_portfolio',
    name: 'Lazy Portfolio',
    risk: 'moderate',
    description:
      'Simple low‑maintenance mix: broad global stock market plus aggregate bonds. Cap‑weighted, minimal tinkering, rebalance occasionally.',
    expectedReturn: '7–9% p.a. (long‑run equity‑tilted)',
    expectedVolatility: '9–12% p.a.',
    learnLinks: [
      { label: 'Lazy portfolio (Investopedia)', url: 'https://www.investopedia.com/terms/l/lazy-portfolio.asp' },
      { label: 'Three‑fund portfolio (Bogleheads)', url: 'https://www.bogleheads.org/wiki/Three-fund_portfolio' }
    ],
    researchLinks: [
      { label: 'Vanguard: Principles for investing success', url: 'https://investor.vanguard.com/investor-resources-education/article/principles-for-investing-success' }
    ],
    assetAllocation: [
      { assetClass: 'Global Stocks', weight: 0.70 },
      { assetClass: 'Aggregate Bonds', weight: 0.30 }
    ]
  },
  // Lazy Portfolio (lower US exposure)
  {
    id: 'lazy_low_us',
    name: 'Lazy Portfolio – Lower US Exposure',
    risk: 'moderate',
    description:
      'Diversified equity sleeve to reduce US concentration: capped 10% allocations to Europe and Emerging Markets, remainder in Global Stocks, plus aggregate bonds.',
    expectedReturn: '6.5–9% p.a. (diversified equity)',
    expectedVolatility: '9–13% p.a.',
    learnLinks: [
      { label: 'Index investing (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Index_fund' }
    ],
    researchLinks: [
      { label: 'MSCI regional diversification research', url: 'https://www.msci.com/research-and-insights' }
    ],
    assetAllocation: [
      { assetClass: 'Europe Stocks',    weight: 0.10 },
      { assetClass: 'Emerging Markets', weight: 0.10 },
      { assetClass: 'Global Stocks',    weight: 0.50 },
      { assetClass: 'Aggregate Bonds',  weight: 0.30 }
    ]
  }
];
  