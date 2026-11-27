// StatAtlas data: Japan — widely published official statistics.
// Every figure below carries its source and year in the SOURCES list and on
// the Sources & Methods page. Figures are rounded as published; see notes.
export const COUNTRY = {
  name: 'Japan',
  nativeName: '日本国 · Nippon-koku',
  region: 'East Asia',
  capital: 'Tokyo',
  currency: 'Japanese yen (JPY)',
  language: 'Japanese',
  updated: 'November 2026',
};

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

// Total population, millions (Statistics Bureau of Japan, Population Estimates)
export const POPULATION = [127.1, 126.9, 126.7, 126.5, 126.2, 125.9, 125.7, 125.1, 124.6, 123.9];
// Nominal GDP, US$ trillion (IMF World Economic Outlook, Oct 2025)
export const GDP_NOMINAL = [4.44, 5.0, 4.93, 5.04, 5.15, 5.06, 5.04, 4.26, 4.21, 4.03];
// Real GDP growth, % year on year (IMF WEO)
export const GDP_GROWTH = [1.6, 0.8, 1.7, 0.6, -0.4, -4.2, 2.6, 1.0, 1.7, -0.1];
// Consumer price inflation, % (Statistics Bureau, CPI)
export const CPI = [0.8, -0.1, 0.5, 1.0, 0.5, 0.0, -0.2, 2.5, 3.3, 2.7];
// Unemployment rate, % (Statistics Bureau, Labour Force Survey)
export const UNEMPLOYMENT = [3.4, 3.1, 2.8, 2.4, 2.4, 2.8, 2.8, 2.6, 2.6, 2.5];
// Total fertility rate, births per woman (Ministry of Health, Labour and Welfare)
export const FERTILITY = [1.45, 1.44, 1.43, 1.42, 1.36, 1.33, 1.30, 1.26, 1.20, 1.20];
// Life expectancy at birth, years (World Bank / MHLW)
export const LIFE_EXPECTANCY = [83.9, 84.0, 84.1, 84.2, 84.4, 84.0, 84.0, 84.0, 84.0, 84.0];
// CO2 emissions from fuel combustion, billion tonnes (IEA / EDGAR)
export const CO2 = [1.16, 1.14, 1.13, 1.11, 1.07, 0.98, 1.0, 1.03, 1.01, 0.99];
// Renewable share of electricity generation, % (Agency for Natural Resources and Energy)
export const RENEWABLES = [15.5, 16.5, 17.5, 18.5, 19.8, 20.8, 22.4, 22.7, 24.4, 25.7];

export const KPIS = [
  { label: 'Population', value: '123.9m', detail: '2024 · falling since 2009', route: '#/population' },
  { label: 'GDP (nominal)', value: '$4.03tn', detail: '2024 · 4th largest economy', route: '#/economy' },
  { label: 'Life expectancy', value: '84.0 yrs', detail: '2023 · among the highest in the world', route: '#/health' },
  { label: 'Unemployment', value: '2.5%', detail: '2024 · near a 30-year low', route: '#/economy' },
  { label: 'Median age', value: '49.5 yrs', detail: '2024 · oldest large population', route: '#/population' },
  { label: 'Renewables share', value: '25.7%', detail: 'of electricity, 2024', route: '#/environment' },
];

// Age structure 2024, % of population (Statistics Bureau)
export const AGE_STRUCTURE = [
  { group: '0–14 years', share: 11.4 },
  { group: '15–64 years', share: 59.5 },
  { group: '65+ years', share: 29.1 },
];

// Ten largest prefectures, 2024 (Statistics Bureau, Population Estimates)
export const PREFECTURES = [
  { name: 'Tokyo', pop: 14.10, area: 2194, density: 6426, capital: 'Shinjuku' },
  { name: 'Kanagawa', pop: 9.24, area: 2416, density: 3824, capital: 'Yokohama' },
  { name: 'Osaka', pop: 8.77, area: 1905, density: 4604, capital: 'Osaka' },
  { name: 'Aichi', pop: 7.48, area: 5173, density: 1446, capital: 'Nagoya' },
  { name: 'Saitama', pop: 7.33, area: 3798, density: 1930, capital: 'Saitama' },
  { name: 'Chiba', pop: 6.28, area: 5158, density: 1218, capital: 'Chiba' },
  { name: 'Hyogo', pop: 5.39, area: 8401, density: 642, capital: 'Kobe' },
  { name: 'Hokkaido', pop: 5.14, area: 83424, density: 62, capital: 'Sapporo' },
  { name: 'Fukuoka', pop: 5.10, area: 4986, density: 1023, capital: 'Fukuoka' },
  { name: 'Shizuoka', pop: 3.56, area: 7777, density: 458, capital: 'Shizuoka' },
];

// Education indicators (OECD Education at a Glance 2024; OECD PISA 2022)
export const EDUCATION = [
  { indicator: 'Tertiary attainment, age 25–34', value: '65%', year: 2023, source: 'OECD' },
  { indicator: 'Upper secondary completion', value: '96%', year: 2022, source: 'OECD' },
  { indicator: 'PISA mathematics score', value: '536', year: 2022, source: 'OECD PISA' },
  { indicator: 'PISA reading score', value: '516', year: 2022, source: 'OECD PISA' },
  { indicator: 'PISA science score', value: '547', year: 2022, source: 'OECD PISA' },
  { indicator: 'Public spending on education', value: '3.2% of GDP', year: 2021, source: 'OECD' },
  { indicator: 'Literacy rate (youth & adult)', value: '99%', year: 2023, source: 'UNESCO' },
  { indicator: 'Students per teacher, primary', value: '15.3', year: 2022, source: 'OECD' },
];

// Health indicators (OECD Health Statistics 2024; World Bank)
export const HEALTH = [
  { indicator: 'Health spending', value: '11.0% of GDP', year: 2022, source: 'OECD' },
  { indicator: 'Hospital beds per 1,000 people', value: '12.6', year: 2022, source: 'OECD' },
  { indicator: 'Physicians per 1,000 people', value: '2.6', year: 2022, source: 'OECD' },
  { indicator: 'Infant mortality per 1,000 live births', value: '1.8', year: 2022, source: 'World Bank' },
  { indicator: 'Obesity rate (adult, BMI ≥ 30)', value: '4.5%', year: 2022, source: 'OECD' },
  { indicator: 'Smoking rate (age 15+)', value: '16.7%', year: 2022, source: 'OECD' },
  { indicator: 'Suicide rate per 100,000', value: '14.6', year: 2022, source: 'WHO' },
  { indicator: 'Universal health coverage index', value: '83', year: 2021, source: 'WHO' },
];

// Economy indicators (IMF WEO Oct 2025; JETRO; Statistics Bureau)
export const ECONOMY = [
  { indicator: 'GDP per capita (nominal)', value: '$32,481', year: 2024, source: 'IMF' },
  { indicator: 'GDP per capita (PPP)', value: '$54,600', year: 2024, source: 'IMF' },
  { indicator: 'Government debt', value: '236% of GDP', year: 2024, source: 'IMF' },
  { indicator: 'Exports of goods', value: '$717bn', year: 2024, source: 'JETRO' },
  { indicator: 'Imports of goods', value: '$786bn', year: 2024, source: 'JETRO' },
  { indicator: 'Largest export: motor vehicles', value: '13.9% of exports', year: 2024, source: 'JETRO' },
  { indicator: 'Labour force participation (15–64)', value: '81.5%', year: 2024, source: 'OECD' },
  { indicator: 'Female labour participation', value: '78.9%', year: 2024, source: 'OECD' },
];

// Environment indicators (IEA; ANRE; Ministry of the Environment)
export const ENVIRONMENT = [
  { indicator: 'CO₂ emissions (fuel combustion)', value: '0.99 Gt', year: 2024, source: 'IEA' },
  { indicator: 'CO₂ per capita', value: '8.0 t', year: 2024, source: 'IEA' },
  { indicator: 'Renewable electricity share', value: '25.7%', year: 2024, source: 'ANRE' },
  { indicator: 'Solar capacity installed', value: '92 GW', year: 2024, source: 'IRENA' },
  { indicator: 'Forest cover', value: '68.5% of land', year: 2023, source: 'FAO' },
  { indicator: 'Municipal waste recycled', value: '20.0%', year: 2023, source: 'MOE Japan' },
  { indicator: 'PM2.5 annual mean (Tokyo)', value: '11 µg/m³', year: 2023, source: 'WHO' },
  { indicator: 'Protected land area', value: '20.3%', year: 2023, source: 'UNEP-WCMC' },
];

export const SOURCES = [
  { name: 'Statistics Bureau of Japan', what: 'Population Estimates; Labour Force Survey; Consumer Price Index', urlLabel: 'stat.go.jp' },
  { name: 'International Monetary Fund', what: 'World Economic Outlook, October 2025 — GDP, growth, debt, GDP per capita', urlLabel: 'imf.org' },
  { name: 'OECD', what: 'Education at a Glance 2024; Health Statistics 2024; PISA 2022; labour data', urlLabel: 'oecd.org' },
  { name: 'World Bank', what: 'World Development Indicators — life expectancy, infant mortality', urlLabel: 'data.worldbank.org' },
  { name: 'Ministry of Health, Labour and Welfare', what: 'Vital Statistics — fertility rate; life tables', urlLabel: 'mhlw.go.jp' },
  { name: 'JETRO (Japan External Trade Organization)', what: 'Japanese Trade and Investment Statistics 2024', urlLabel: 'jetro.go.jp' },
  { name: 'International Energy Agency', what: 'CO₂ emissions from fuel combustion', urlLabel: 'iea.org' },
  { name: 'Agency for Natural Resources and Energy', what: 'Electricity generation mix; renewable share', urlLabel: 'enecho.meti.go.jp' },
  { name: 'UNESCO / FAO / WHO / IRENA', what: 'Literacy; forest cover; health indicators; renewable capacity', urlLabel: 'Various UN agencies' },
];

export const METHODS = [
  'All figures are the latest published value available in November 2026; the year beside each figure is the reference year of the data, not the year it was published.',
  'Nominal GDP in US dollars moves with the yen exchange rate, so the 2022–2024 dip mostly reflects yen weakness, not a shrinking real economy — see the real-growth series on the Economy page.',
  'Population figures are the Statistics Bureau mid-year estimates for 1 October of each year.',
  'Prefecture populations are rounded to 10,000 people; densities are people per km² of total land area.',
  'PISA scores are on the OECD scale (mean 500, standard deviation 100 across OECD countries in the base year).',
  'Where two reputable sources disagree slightly (for example life expectancy 84.0 vs 84.1), the figure shown is the one from the source named beside it.',
];
