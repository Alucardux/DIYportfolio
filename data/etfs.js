/**
 * ETF lookup keyed by asset class → market code → array of ETFs.
 * Market codes: US, DE (XETRA), IT (Borsa Italiana), NL (Euronext Amsterdam), UK (LSE)
 * Fields: name, ticker, isin, ter, exchange, currency, link (JustETF), capitalization (AUM, optional)
 */
const etfDatabase = {
  'Global Stocks': {
    US: [
      { name: 'Vanguard Total World Stock ETF', ticker: 'VT',   isin: 'US9220427424', ter: 0.07, exchange: 'NYSE', currency: 'USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=US9220427424' },
      { name: 'iShares Core MSCI World ETF',    ticker: 'URTH', isin: 'US46435G1013', ter: 0.24, exchange: 'NYSE', currency: 'USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=US46435G1013' },
      { name: 'iShares MSCI ACWI ETF',          ticker: 'ACWI', isin: 'US4642882579', ter: 0.32, exchange: 'NASDAQ', currency: 'USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=US4642882579' }
    ],
    DE: [
      { name: 'Vanguard FTSE All-World UCITS',  ticker: 'VWCE', isin: 'IE00BK5BQT80', ter: 0.22, exchange: 'XETRA', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BK5BQT80' },
      { name: 'iShares Core MSCI World UCITS',  ticker: 'EUNL', isin: 'IE00B4L5Y983', ter: 0.20, exchange: 'XETRA', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B4L5Y983' },
      { name: 'iShares MSCI ACWI UCITS',        ticker: 'SSAC', isin: 'IE00B6R52259', ter: 0.20, exchange: 'XETRA', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B6R52259' }
    ],
    IT: [
      { name: 'Vanguard FTSE All-World UCITS',  ticker: 'VWCE', isin: 'IE00BK5BQT80', ter: 0.22, exchange: 'Borsa Italiana', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BK5BQT80' },
      { name: 'iShares Core MSCI World UCITS',  ticker: 'SWDA', isin: 'IE00B4L5Y983', ter: 0.20, exchange: 'Borsa Italiana', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B4L5Y983' },
      { name: 'iShares MSCI ACWI UCITS',        ticker: 'SSAC', isin: 'IE00B6R52259', ter: 0.20, exchange: 'Borsa Italiana', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B6R52259' }
    ],
    NL: [
      { name: 'Vanguard FTSE All-World UCITS',  ticker: 'VWCE', isin: 'IE00BK5BQT80', ter: 0.22, exchange: 'Euronext Amsterdam', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BK5BQT80' },
      { name: 'iShares Core MSCI World UCITS',  ticker: 'IWDA', isin: 'IE00B4L5Y983', ter: 0.20, exchange: 'Euronext Amsterdam', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B4L5Y983' },
      { name: 'iShares MSCI ACWI UCITS',        ticker: 'SSAC', isin: 'IE00B6R52259', ter: 0.20, exchange: 'Euronext Amsterdam', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B6R52259' }
    ],
    UK: [
      { name: 'Vanguard FTSE All-World UCITS',  ticker: 'VWRP', isin: 'IE00BK5BQT80', ter: 0.22, exchange: 'LSE', currency: 'USD/GBP', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BK5BQT80' },
      { name: 'iShares Core MSCI World UCITS',  ticker: 'SWDA', isin: 'IE00B4L5Y983', ter: 0.20, exchange: 'LSE', currency: 'USD/GBP', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B4L5Y983' },
      { name: 'iShares MSCI ACWI UCITS',        ticker: 'SSAC', isin: 'IE00B6R52259', ter: 0.20, exchange: 'LSE', currency: 'USD/GBP', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B6R52259' }
    ]
  },

  'Aggregate Bonds': {
    US: [
      { name: 'Vanguard Total Bond Market ETF', ticker: 'BND',  isin: 'US9219378356', ter: 0.03, exchange: 'NYSE', currency: 'USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=US9219378356' },
      { name: 'iShares Core U.S. Aggregate',    ticker: 'AGG',  isin: 'US4642872265', ter: 0.04, exchange: 'NYSE', currency: 'USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=US4642872265' },
      { name: 'Schwab U.S. Aggregate Bond',     ticker: 'SCHZ', isin: 'US8085247973', ter: 0.03, exchange: 'NYSE', currency: 'USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=US8085247973' }
    ],
    DE: [
      { name: 'iShares Global Aggregate Bond UCITS', ticker: 'AGGU', isin: 'IE00BDBRDM35', ter: 0.10, exchange: 'XETRA', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BDBRDM35' },
      { name: 'Vanguard Global Bond UCITS',          ticker: 'VAGF', isin: 'IE00BG47KH54', ter: 0.10, exchange: 'XETRA', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BG47KH54' },
      { name: 'SPDR Bloomberg Global Aggregate Bond UCITS', ticker: 'GLAG', isin: 'IE00B45Q9038', ter: 0.10, exchange: 'XETRA', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B45Q9038' }
    ],
    IT: [
      { name: 'iShares Global Aggregate Bond UCITS', ticker: 'AGGU', isin: 'IE00BDBRDM35', ter: 0.10, exchange: 'Borsa Italiana', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BDBRDM35' },
      { name: 'Vanguard Global Bond UCITS',          ticker: 'VAGF', isin: 'IE00BG47KH54', ter: 0.10, exchange: 'Borsa Italiana', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BG47KH54' },
      { name: 'SPDR Bloomberg Global Aggregate Bond UCITS', ticker: 'GLAG', isin: 'IE00B45Q9038', ter: 0.10, exchange: 'Borsa Italiana', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B45Q9038' }
    ],
    NL: [
      { name: 'iShares Global Aggregate Bond UCITS', ticker: 'AGGU', isin: 'IE00BDBRDM35', ter: 0.10, exchange: 'Euronext Amsterdam', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BDBRDM35' },
      { name: 'Vanguard Global Bond UCITS',          ticker: 'VAGF', isin: 'IE00BG47KH54', ter: 0.10, exchange: 'Euronext Amsterdam', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BG47KH54' },
      { name: 'SPDR Bloomberg Global Aggregate Bond UCITS', ticker: 'GLAG', isin: 'IE00B45Q9038', ter: 0.10, exchange: 'Euronext Amsterdam', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B45Q9038' }
    ],
    UK: [
      { name: 'iShares Global Aggregate Bond UCITS', ticker: 'AGGU', isin: 'IE00BDBRDM35', ter: 0.10, exchange: 'LSE', currency: 'GBP/USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BDBRDM35' },
      { name: 'Vanguard Global Bond UCITS',          ticker: 'VAGP', isin: 'IE00BG47KH54', ter: 0.10, exchange: 'LSE', currency: 'GBP/USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BG47KH54' },
      { name: 'SPDR Bloomberg Global Aggregate Bond UCITS', ticker: 'GLAG', isin: 'IE00B45Q9038', ter: 0.10, exchange: 'LSE', currency: 'GBP/USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B45Q9038' }
    ]
  },

  'Long‑Term Bonds': {
    US: [
      { name: 'iShares 20+ Year Treasury',      ticker: 'TLT',  isin: 'US4642874329', ter: 0.15, exchange: 'NYSE', currency: 'USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=US4642874329' },
      { name: 'Vanguard Extended Duration',     ticker: 'EDV',  isin: 'US9219107096', ter: 0.06, exchange: 'NYSE', currency: 'USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=US9219107096' },
      { name: 'Vanguard Long-Term Treasury',    ticker: 'VGLT', isin: 'US9219468854', ter: 0.04, exchange: 'NASDAQ', currency: 'USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=US9219468854' }
    ],
    DE: [
      { name: 'iShares € Govt Bond 20yr UCITS', ticker: 'IBGL', isin: 'IE00B2PCSC48', ter: 0.08, exchange: 'XETRA', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B2PCSC48' },
      { name: 'Lyxor Euro Govt 15+Y UCITS',    ticker: 'MTH',  isin: 'FR0010647310', ter: 0.07, exchange: 'XETRA', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=FR0010647310' }
    ],
    IT: [
      { name: 'iShares € Govt Bond 20yr UCITS', ticker: 'IBGL', isin: 'IE00B2PCSC48', ter: 0.08, exchange: 'Borsa Italiana', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B2PCSC48' }
    ],
    NL: [
      { name: 'iShares € Govt Bond 20yr UCITS', ticker: 'IBGL', isin: 'IE00B2PCSC48', ter: 0.08, exchange: 'Euronext Amsterdam', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B2PCSC48' }
    ],
    UK: [
      { name: 'iShares € Govt Bond 20yr UCITS', ticker: 'IBGL', isin: 'IE00B2PCSC48', ter: 0.08, exchange: 'LSE', currency: 'GBP/EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B2PCSC48' }
    ]
  },

  'Cash‑like Bills': {
    US: [
      { name: 'iShares 0-3 Month Treasury (SGOV)',  ticker: 'SGOV', isin: 'US46436E7181', ter: 0.07, exchange: 'NYSE', currency: 'USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=US46436E7181' },
      { name: 'SPDR 1-3 Month T‑Bill (BIL)',       ticker: 'BIL',  isin: 'US78464A6805', ter: 0.14, exchange: 'NYSE', currency: 'USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=US78464A6805' },
      { name: 'iShares Short Treasury Bond',        ticker: 'SHV',  isin: 'US4642886795', ter: 0.15, exchange: 'NYSE', currency: 'USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=US4642886795' }
    ],
    DE: [
      { name: 'iShares € Ultrashort Bond',          ticker: 'ERNE', isin: 'IE00BCRY6557', ter: 0.09, exchange: 'XETRA', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BCRY6557' }
    ],
    IT: [
      { name: 'Lyxor 0-3M € T-Bill UCITS',         ticker: 'SMTB', isin: 'LU1650490474', ter: 0.08, exchange: 'Borsa Italiana', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=LU1650490474' }
    ],
    NL: [
      { name: 'iShares € Ultrashort Bond',          ticker: 'ERNE', isin: 'IE00BCRY6557', ter: 0.09, exchange: 'Euronext Amsterdam', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BCRY6557' }
    ],
    UK: [
      { name: 'iShares £ Ultrashort Bond',          ticker: 'ERNS', isin: 'IE00BCRY6003', ter: 0.09, exchange: 'LSE', currency: 'GBP', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BCRY6003' }
    ]
  },

  Gold: {
    US: [
      { name: 'SPDR Gold Shares',               ticker: 'GLD',  isin: 'US78463V1070', ter: 0.40, exchange: 'NYSE', currency: 'USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=US78463V1070' },
      { name: 'SPDR Gold MiniShares',           ticker: 'GLDM', isin: 'US78468R8877', ter: 0.10, exchange: 'NYSE', currency: 'USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=US78468R8877' },
      { name: 'iShares Gold Trust',             ticker: 'IAU',  isin: 'US4642851053', ter: 0.25, exchange: 'NYSE', currency: 'USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=US4642851053' }
    ],
    UK: [
      { name: 'iShares Physical Gold ETC',      ticker: 'SGLN', isin: 'IE00B579F325', ter: 0.15, exchange: 'LSE', currency: 'GBP/USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B579F325' },
      { name: 'WisdomTree Physical Gold',       ticker: 'PHAU', isin: 'JE00B1VS3770', ter: 0.19, exchange: 'LSE', currency: 'GBP/USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=JE00B1VS3770' }
    ]
  },

  'Broad Commodities': {
    US: [
      { name: 'Invesco DB Commodity ETF',       ticker: 'DBC',  isin: 'US46138B1035', ter: 0.85, exchange: 'NYSE', currency: 'USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=US46138B1035' },
      { name: 'Invesco Optimum Yield Commodity',ticker: 'PDBC', isin: 'US46138G6717', ter: 0.59, exchange: 'NYSE', currency: 'USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=US46138G6717' },
      { name: 'iShares GSCI Commodity ETF',     ticker: 'GSG',  isin: 'US46428R1077', ter: 0.75, exchange: 'NYSE', currency: 'USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=US46428R1077' }
    ],
    DE: [
      { name: 'iShares Diversified Commodity UCITS',ticker: 'ICOM', isin: 'IE00BDFL4P12', ter: 0.25, exchange: 'XETRA', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BDFL4P12' },
      { name: 'WisdomTree Broad Commodity UCITS',  ticker: 'BRCM', isin: 'IE00BKY53Q70', ter: 0.49, exchange: 'XETRA', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BKY53Q70' }
    ],
    IT: [
      { name: 'iShares Diversified Commodity UCITS',ticker: 'ICOM', isin: 'IE00BDFL4P12', ter: 0.25, exchange: 'Borsa Italiana', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BDFL4P12' }
    ],
    NL: [
      { name: 'iShares Diversified Commodity UCITS',ticker: 'ICOM', isin: 'IE00BDFL4P12', ter: 0.25, exchange: 'Euronext Amsterdam', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BDFL4P12' }
    ],
    UK: [
      { name: 'iShares Diversified Commodity UCITS',ticker: 'ICOM', isin: 'IE00BDFL4P12', ter: 0.25, exchange: 'LSE', currency: 'GBP/USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BDFL4P12' },
      { name: 'WisdomTree Enhanced Commodity UCITS',ticker: 'WCOA', isin: 'IE00BYMLZY74', ter: 0.35, exchange: 'LSE', currency: 'GBP/USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BYMLZY74' }
    ]
  },

  'Home Stocks': {
    US: [
      { name: 'SPDR S&P 500 ETF Trust',        ticker: 'SPY',  isin: 'US78462F1030', ter: 0.09, exchange: 'NYSE', currency: 'USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=US78462F1030' },
      { name: 'Vanguard S&P 500 ETF',          ticker: 'VOO',  isin: 'US9229083632', ter: 0.03, exchange: 'NYSE', currency: 'USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=US9229083632' },
      { name: 'iShares Core S&P 500 ETF',      ticker: 'IVV',  isin: 'US4642872000', ter: 0.03, exchange: 'NYSE', currency: 'USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=US4642872000' }
    ],
    DE: [
      { name: 'Xtrackers Core DAX UCITS',      ticker: 'DBXD', isin: 'LU0274211480', ter: 0.09, exchange: 'XETRA', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=LU0274211480' }
    ],
    IT: [
      { name: 'iShares FTSE MIB UCITS',        ticker: 'MIB',  isin: 'IE00B1XNH568', ter: 0.35, exchange: 'Borsa Italiana', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B1XNH568' }
    ],
    NL: [
      { name: 'iShares AEX UCITS',             ticker: 'IAEX', isin: 'IE00B0M62S72', ter: 0.30, exchange: 'Euronext Amsterdam', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B0M62S72' }
    ],
    UK: [
      { name: 'iShares Core FTSE 100 UCITS (GBP) Dist', ticker: 'IUSZ', isin: 'IE0005042456', ter: 0.07, exchange: 'LSE', currency: 'GBP', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE0005042456' }
    ]
  },

  'Europe Stocks': {
    US: [
      { name: 'iShares MSCI Europe ETF', ticker: 'IEV',  isin: 'US46435G3349', ter: 0.10, exchange: 'NYSE', currency: 'USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=US46435G3349' },
      { name: 'Vanguard FTSE Europe ETF', ticker: 'VGK',  isin: 'US9220428745', ter: 0.08, exchange: 'NYSE', currency: 'USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=US9220428745' },
      { name: 'iShares Core MSCI Europe ETF', ticker: 'IEUR', isin: 'US46434V7951', ter: 0.09, exchange: 'NYSE', currency: 'USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=US46434V7951' }
    ],
    DE: [
      { name: 'iShares Core MSCI Europe UCITS', ticker: 'IMEU', isin: 'IE00B1YZSC51', ter: 0.12, exchange: 'XETRA', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B1YZSC51' },
      { name: 'Xtrackers MSCI Europe UCITS',    ticker: 'DX2J', isin: 'IE00BM67HT60', ter: 0.12, exchange: 'XETRA', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BM67HT60' },
      { name: 'Lyxor Core STOXX Europe 600',    ticker: 'MEUD', isin: 'LU0908501215', ter: 0.07, exchange: 'XETRA', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=LU0908501215' }
    ],
    IT: [
      { name: 'iShares Core MSCI Europe UCITS', ticker: 'IMEU', isin: 'IE00B1YZSC51', ter: 0.12, exchange: 'Borsa Italiana', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B1YZSC51' },
      { name: 'Xtrackers MSCI Europe UCITS',    ticker: 'XMEU', isin: 'IE00BM67HT60', ter: 0.12, exchange: 'Borsa Italiana', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BM67HT60' },
      { name: 'Lyxor Core STOXX Europe 600',    ticker: 'MEUD', isin: 'LU0908501215', ter: 0.07, exchange: 'Borsa Italiana', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=LU0908501215' }
    ],
    NL: [
      { name: 'iShares Core MSCI Europe UCITS', ticker: 'IMEU', isin: 'IE00B1YZSC51', ter: 0.12, exchange: 'Euronext Amsterdam', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B1YZSC51' },
      { name: 'Xtrackers MSCI Europe UCITS',    ticker: 'XMEU', isin: 'IE00BM67HT60', ter: 0.12, exchange: 'Euronext Amsterdam', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BM67HT60' },
      { name: 'Lyxor Core STOXX Europe 600',    ticker: 'MEUD', isin: 'LU0908501215', ter: 0.07, exchange: 'Euronext Amsterdam', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=LU0908501215' }
    ],
    UK: [
      { name: 'iShares Core MSCI Europe UCITS', ticker: 'IMEU', isin: 'IE00B1YZSC51', ter: 0.12, exchange: 'LSE', currency: 'GBP/USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B1YZSC51' },
      { name: 'Xtrackers MSCI Europe UCITS',    ticker: 'XMEU', isin: 'IE00BM67HT60', ter: 0.12, exchange: 'LSE', currency: 'GBP/USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BM67HT60' },
      { name: 'Lyxor Core STOXX Europe 600',    ticker: 'MEUD', isin: 'LU0908501215', ter: 0.07, exchange: 'LSE', currency: 'GBP/USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=LU0908501215' }
    ]
  },

  'Emerging Markets': {
    US: [
      { name: 'Vanguard FTSE Emerging Markets ETF', ticker: 'VWO', isin: 'US9220428588', ter: 0.08, exchange: 'NYSE', currency: 'USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=US9220428588' },
      { name: 'iShares Core MSCI EM ETF',           ticker: 'IEMG', isin: 'US46434G1031', ter: 0.09, exchange: 'NYSE', currency: 'USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=US46434G1031' },
      { name: 'iShares MSCI Emerging Markets ETF',  ticker: 'EEM',  isin: 'US4642872349', ter: 0.69, exchange: 'NYSE', currency: 'USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=US4642872349' }
    ],
    DE: [
      { name: 'iShares Core MSCI EM IMI UCITS',   ticker: 'EIMI', isin: 'IE00BKM4GZ66', ter: 0.18, exchange: 'XETRA', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BKM4GZ66' },
      { name: 'Vanguard FTSE EM UCITS',           ticker: 'VFEM', isin: 'IE00B3VVMM84', ter: 0.22, exchange: 'XETRA', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B3VVMM84' },
      { name: 'Xtrackers MSCI Emerging Markets',  ticker: 'XMME', isin: 'IE00BTJRMP35', ter: 0.20, exchange: 'XETRA', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BTJRMP35' }
    ],
    IT: [
      { name: 'iShares Core MSCI EM IMI UCITS',   ticker: 'EIMI', isin: 'IE00BKM4GZ66', ter: 0.18, exchange: 'Borsa Italiana', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BKM4GZ66' },
      { name: 'Vanguard FTSE EM UCITS',           ticker: 'VFEM', isin: 'IE00B3VVMM84', ter: 0.22, exchange: 'Borsa Italiana', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B3VVMM84' }
    ],
    NL: [
      { name: 'iShares Core MSCI EM IMI UCITS',   ticker: 'EIMI', isin: 'IE00BKM4GZ66', ter: 0.18, exchange: 'Euronext Amsterdam', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BKM4GZ66' },
      { name: 'Vanguard FTSE EM UCITS',           ticker: 'VFEM', isin: 'IE00B3VVMM84', ter: 0.22, exchange: 'Euronext Amsterdam', currency: 'EUR', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B3VVMM84' }
    ],
    UK: [
      { name: 'iShares Core MSCI EM IMI UCITS',   ticker: 'EIMI', isin: 'IE00BKM4GZ66', ter: 0.18, exchange: 'LSE', currency: 'GBP/USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BKM4GZ66' },
      { name: 'Vanguard FTSE EM UCITS',           ticker: 'VFEM', isin: 'IE00B3VVMM84', ter: 0.22, exchange: 'LSE', currency: 'GBP/USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B3VVMM84' },
      { name: 'Xtrackers MSCI Emerging Markets',  ticker: 'XMME', isin: 'IE00BTJRMP35', ter: 0.20, exchange: 'LSE', currency: 'GBP/USD', link: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BTJRMP35' }
    ]
  }
};
  
// Enrich with approximate AUM (in billions) to rank by size and filter to >= $1B
const aumByIsin = {
  // Global Stocks
  'US9220427424': 40, // VT
  'US4642882579': 20, // ACWI
  'US46435G1013': 2,  // URTH
  'IE00B4L5Y983': 60, // EUNL/SWDA/IWDA
  'IE00BK5BQT80': 15, // VWCE/VWRP
  'IE00B6R52259': 7,  // SSAC

  // Aggregate Bonds
  'US9219378356': 100, // BND
  'US4642872265': 100, // AGG
  'US8085247973': 10,  // SCHZ
  'IE00BDBRDM35': 20,  // AGGU
  'IE00BG47KH54': 8,   // VAGF/VAGP
  'IE00B45Q9038': 2,   // GLAG

  // Long‑Term Bonds
  'US4642874329': 40, // TLT
  'US9219107096': 9,  // EDV
  'US9219468854': 7,  // VGLT
  'IE00B2PCSC48': 2,  // IBGL
  'FR0010647310': 1,  // MTH

  // Cash‑like Bills
  'US46436E7181': 30,  // SGOV
  'US78464A6805': 25,  // BIL
  'US4642886795': 20,  // SHV
  'IE00BCRY6557': 3,   // ERNE
  'IE00BCRY6003': 1.5, // ERNS
  'LU1650490474': 0.2, // SMTB (below 1B)

  // Gold
  'US78463V1070': 60, // GLD
  'US78468R8877': 10, // GLDM
  'US4642851053': 30, // IAU
  'IE00B579F325': 16, // SGLN
  'JE00B1VS3770': 9,  // PHAU

  // Broad Commodities
  'US46138G6717': 16, // PDBC
  'US46138B1035': 3,  // DBC
  'US46428R1077': 1.5,// GSG
  'IE00BDFL4P12': 2.5,// ICOM
  'IE00BKY53Q70': 0.6,// BRCM (below 1B)
  'IE00BYMLZY74': 0.35,// WCOA (below 1B)

  // Home Stocks
  'US78462F1030': 500, // SPY
  'US9229083632': 400, // VOO
  'US4642872000': 350, // IVV
  'LU0274211480': 3,   // DBXD
  'IE00B1XNH568': 2,   // MIB
  'IE00B0M62S72': 2,   // IAEX
  'IE0005042456': 3,   // IUSZ

  // Europe Stocks
  'US9220428745': 20, // VGK
  'US46434V7951': 5,  // IEUR
  'US46435G3349': 4,  // IEV
  'IE00B1YZSC51': 10, // IMEU
  'LU0908501215': 1.3,// MEUD
  'IE00BM67HT60': 0.8,// DX2J/XMEU (below 1B)

  // Emerging Markets
  'US46434G1031': 75, // IEMG
  'US9220428588': 70, // VWO
  'US4642872349': 25, // EEM
  'IE00BKM4GZ66': 18, // EIMI
  'IE00B3VVMM84': 8,  // VFEM
  'IE00BTJRMP35': 1.3 // XMME
};

Object.keys(etfDatabase).forEach(asset => {
  const byMarket = etfDatabase[asset];
  Object.keys(byMarket).forEach(market => {
    byMarket[market].forEach(etf => {
      if (Object.prototype.hasOwnProperty.call(aumByIsin, etf.isin)) {
        etf.aum_bil = aumByIsin[etf.isin];
      }
    });
  });
});
  