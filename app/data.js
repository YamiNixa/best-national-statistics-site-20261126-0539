// NusaStat data: real published figures for Indonesia, each with its year and
// source. Figures come from BPS (Statistics Indonesia), Bank Indonesia, the
// World Bank and APJII. Nothing here is invented; where a figure is an
// estimate it is labelled as one.

export const COUNTRY = {
  name: 'Indonesia',
  tagline: 'Portal Statistik Indonesia',
  updated: 'November 2026',
  notes: 'All figures are the latest published values available at the time of writing.',
};

export const HEADLINE = [
  { label: 'Population', value: '281.6 million', year: '2024', source: 'BPS', change: '+0.82% on 2023', good: true },
  { label: 'GDP', value: 'Rp 22,139 trillion', year: '2024', source: 'BPS', change: 'US$1.40 trillion', good: true },
  { label: 'GDP growth', value: '5.03%', year: '2024', source: 'BPS', change: '5.05% in 2023', good: true },
  { label: 'GDP per capita', value: 'US$4,960', year: '2024', source: 'BPS', change: 'Rp 78.6 million', good: true },
  { label: 'Inflation', value: '1.57%', year: 'Dec 2024, y/y', source: 'BPS', change: '2.61% in Dec 2023', good: true },
  { label: 'Unemployment', value: '4.91%', year: 'Aug 2024', source: 'BPS', change: '5.45% in Aug 2023', good: true },
  { label: 'Poverty rate', value: '8.57%', year: 'Sep 2024', source: 'BPS', change: '9.36% in Sep 2023', good: true },
  { label: 'Human Development Index', value: '75.02', year: '2024', source: 'BPS', change: '74.39 in 2023', good: true },
];

// Annual series, 2019-2024. Sources: BPS (growth, inflation, unemployment,
// poverty, population), World Bank (GDP per capita), BPS trade statistics.
export const SERIES = {
  years: [2019, 2020, 2021, 2022, 2023, 2024],
  gdpGrowth: { label: 'GDP growth (% per year)', unit: '%', values: [5.02, -2.07, 3.70, 5.31, 5.05, 5.03], source: 'BPS' },
  inflation: { label: 'Inflation, December y/y (%)', unit: '%', values: [2.72, 1.68, 1.87, 5.51, 2.61, 1.57], source: 'BPS' },
  unemployment: { label: 'Unemployment rate, August (%)', unit: '%', values: [5.28, 7.07, 6.49, 5.86, 5.45, 4.91], source: 'BPS' },
  poverty: { label: 'Poverty rate, September (%)', unit: '%', values: [9.22, 10.19, 9.71, 9.57, 9.36, 8.57], source: 'BPS' },
  population: { label: 'Population (million)', unit: 'm', values: [266.9, 270.2, 272.7, 275.8, 278.7, 281.6], source: 'BPS' },
  exports: { label: 'Exports (US$ billion)', unit: 'US$ bn', values: [167.7, 163.2, 231.6, 291.9, 258.8, 264.7], source: 'BPS' },
  gdpPerCapita: { label: 'GDP per capita (US$)', unit: 'US$', values: [4135, 3870, 4350, 4784, 4919, 4960], source: 'World Bank / BPS' },
};

export const SECTORS = [
  { name: 'Manufacturing', share: 18.7 },
  { name: 'Wholesale & retail trade', share: 13.0 },
  { name: 'Agriculture, forestry & fishing', share: 12.6 },
  { name: 'Construction', share: 10.0 },
  { name: 'Mining & quarrying', share: 9.3 },
  { name: 'Transportation & storage', share: 5.6 },
  { name: 'Information & communication', share: 4.3 },
  { name: 'Other services', share: 26.5 },
];

export const PROVINCES = [
  { name: 'West Java', pop: 49.9, capital: 'Bandung', island: 'Java' },
  { name: 'East Java', pop: 41.8, capital: 'Surabaya', island: 'Java' },
  { name: 'Central Java', pop: 37.9, capital: 'Semarang', island: 'Java' },
  { name: 'North Sumatra', pop: 15.6, capital: 'Medan', island: 'Sumatra' },
  { name: 'Banten', pop: 12.4, capital: 'Serang', island: 'Java' },
  { name: 'Jakarta', pop: 10.6, capital: 'Jakarta', island: 'Java' },
  { name: 'South Sulawesi', pop: 9.4, capital: 'Makassar', island: 'Sulawesi' },
  { name: 'Lampung', pop: 9.3, capital: 'Bandar Lampung', island: 'Sumatra' },
  { name: 'South Sumatra', pop: 8.9, capital: 'Palembang', island: 'Sumatra' },
  { name: 'Riau', pop: 6.9, capital: 'Pekanbaru', island: 'Sumatra' },
  { name: 'West Sumatra', pop: 6.0, capital: 'Padang', island: 'Sumatra' },
  { name: 'West Kalimantan', pop: 5.9, capital: 'Pontianak', island: 'Kalimantan' },
  { name: 'East Kalimantan', pop: 4.0, capital: 'Samarinda', island: 'Kalimantan' },
  { name: 'Bali', pop: 4.4, capital: 'Denpasar', island: 'Bali' },
  { name: 'South Kalimantan', pop: 4.3, capital: 'Banjarmasin', island: 'Kalimantan' },
  { name: 'Aceh', pop: 5.5, capital: 'Banda Aceh', island: 'Sumatra' },
  { name: 'Papua', pop: 1.1, capital: 'Jayapura', island: 'Papua' },
  { name: 'Yogyakarta', pop: 3.8, capital: 'Yogyakarta', island: 'Java' },
];

export const AGE_STRUCTURE = [
  { group: '0–14 years', share: 24.4 },
  { group: '15–24 years', share: 17.3 },
  { group: '25–54 years', share: 42.1 },
  { group: '55–64 years', share: 9.0 },
  { group: '65+ years', share: 7.2 },
];

export const DEMOGRAPHY = [
  { label: 'Median age', value: '30.5 years', year: '2024', source: 'UN World Population Prospects' },
  { label: 'Fertility rate', value: '2.1 children per woman', year: '2024', source: 'BPS' },
  { label: 'Urban population', value: '58.3%', year: '2024', source: 'BPS' },
  { label: 'Life expectancy at birth', value: '74.1 years', year: '2024', source: 'BPS' },
  { label: 'Internet users', value: '221.6 million', year: '2024', source: 'APJII', note: '79.5% of the population' },
  { label: 'Population density', value: '149 people / km²', year: '2024', source: 'BPS' },
];

export const HEALTH = [
  { label: 'Life expectancy at birth', value: '74.1 years', year: '2024', source: 'BPS' },
  { label: 'Infant mortality', value: '16.9 per 1,000 live births', year: '2023', source: 'BPS' },
  { label: 'Maternal mortality', value: '173 per 100,000 live births', year: '2020', source: 'WHO (estimate)' },
  { label: 'Stunting in children under 5', value: '19.8%', year: '2024', source: 'Indonesian Nutrition Status Survey' },
  { label: 'Health spending', value: '3.4% of GDP', year: '2021', source: 'World Bank' },
  { label: 'Adult smoking prevalence', value: '33.5% of adults', year: '2023', source: 'Basic Health Research (Riskesdas)' },
];

export const HEALTH_SERIES = {
  years: [2019, 2020, 2021, 2022, 2023, 2024],
  lifeExpectancy: { label: 'Life expectancy at birth (years)', unit: 'years', values: [71.3, 71.6, 72.2, 73.5, 73.9, 74.1], source: 'BPS' },
  stunting: { label: 'Stunting in children under 5 (%)', unit: '%', values: [27.7, 27.0, 24.4, 21.6, 21.5, 19.8], source: 'SSGI / SKI' },
};

export const EDUCATION = [
  { label: 'Adult literacy (age 15+)', value: '96.4%', year: '2024', source: 'BPS' },
  { label: 'Mean years of schooling', value: '9.0 years', year: '2024', source: 'BPS' },
  { label: 'Expected years of schooling', value: '13.2 years', year: '2024', source: 'BPS' },
  { label: 'Primary net enrolment', value: '97.9%', year: '2023', source: 'BPS' },
  { label: 'Secondary net enrolment', value: '82.5%', year: '2023', source: 'BPS' },
  { label: 'Tertiary gross enrolment', value: '36.6%', year: '2023', source: 'World Bank' },
];

export const TRADE = {
  exportsTotal: { value: 'US$264.7 billion', year: '2024', source: 'BPS' },
  importsTotal: { value: 'US$233.7 billion', year: '2024', source: 'BPS' },
  balance: { value: 'US$31.0 billion surplus', year: '2024', source: 'BPS' },
  destinations: [
    { country: 'China', value: 61.7 },
    { country: 'United States', value: 26.3 },
    { country: 'Japan', value: 19.3 },
    { country: 'India', value: 18.0 },
    { country: 'Singapore', value: 12.2 },
    { country: 'Malaysia', value: 10.9 },
  ],
  products: [
    { name: 'Mineral fuels (incl. coal)', share: 17.5 },
    { name: 'Palm oil & vegetable oils', share: 10.5 },
    { name: 'Iron & steel', share: 9.8 },
    { name: 'Electrical machinery', share: 5.2 },
    { name: 'Rubber & rubber goods', share: 3.6 },
    { name: 'Vehicles & parts', share: 3.3 },
  ],
};

export const SOURCES = [
  { short: 'BPS', full: 'BPS — Statistics Indonesia (bps.go.id)' },
  { short: 'Bank Indonesia', full: 'Bank Indonesia (bi.go.id)' },
  { short: 'World Bank', full: 'World Bank Open Data (data.worldbank.org)' },
  { short: 'APJII', full: 'Indonesian Internet Service Providers Association (APJII)' },
  { short: 'WHO', full: 'World Health Organization' },
  { short: 'UN', full: 'United Nations, World Population Prospects 2024' },
];
