// Complete 23andMe dataset for Andrew Hariz — Swiss Archival Specimen Edition
// Includes: 23-pair chromosome painting, 7 Levantine genetic groups, 45 sub-national regions,
// Ancestry Timeline (1730-1970), Parental Inheritance, 21 Historical Matches (1527 BCE-1504 CE),
// 194 Neanderthal variants + 4 traits, full H / J-L26 phylogenies, 45 traits, and 5-gen pedigree.

export const SUMMARY_META = {
  subject: 'Andrew Hariz',
  reportDate: '2025-09-18',
  maternalHaplogroup: {
    id: 'H',
    rarity: '1 in 16 customers',
    origin: 'Middle East (<18,000 ya) → Post-Glacial Europe',
    chain: [
      { code: 'L', age: '180k ya' },
      { code: 'L3', age: '65k ya' },
      { code: 'N', age: '59k ya' },
      { code: 'R', age: '57k ya' },
      { code: 'H', age: '18k ya' }
    ],
    notable: ['Marie Antoinette', 'Prince Philip', 'Nicolaus Copernicus'],
    summary: 'Originated in the Middle East <18,000 years ago during the Ice Age, sheltered in Mediterranean refugia (including Iberia), then expanded across Europe with Neolithic farmers (~12,000 ya). Today >40% of Europeans carry H.'
  },
  paternalHaplogroup: {
    id: 'J-L26',
    rarity: '1 in 29 customers',
    origin: 'Fertile Crescent & Levant (<34,000 ya)',
    chain: [
      { code: 'A', age: '275k ya' },
      { code: 'F-M89', age: '76k ya' },
      { code: 'J-M304', age: '48k ya' },
      { code: 'J-M172', age: '36k ya' },
      { code: 'J-L26', age: '<34k ya' }
    ],
    notable: ['Fertile Crescent Farmers', 'Phoenician Seafarers', 'Ancient Greeks'],
    summary: 'Sub-branch of J-M172 (~1,360 generations ago) rooted in the Levant and Fertile Crescent. Expanded over the last 10,000 years across Cyprus, Crete, Italy, the Balkans, and Armenia via early farmers and Phoenician maritime trade.'
  },
  neanderthal: {
    variants: 194,
    tested: 7462,
    dnaPct: '<2%',
    moreThanPct: 6,
    pdfFewerThanPct: 98,
    traits: [
      { count: 1, trait: 'More itchy mosquito bites' },
      { count: 2, trait: 'Worse sense of direction' },
      { count: 1, trait: 'Less likely to fear heights' },
      { count: 1, trait: 'Less likely to sneeze on a full stomach' }
    ]
  }
};

// High-contrast Swiss Print Ink Palette
export const POPULATION_COLORS = {
  'Irish': '#116a46',
  'English': '#0047ab',
  'Scottish': '#006d77',
  'Broadly British & Irish': '#3b73b9',
  'Levantine': '#d92d20',
  'Cypriot': '#c27803',
  'Broadly Western Asian & North African': '#e08e26',
  'Bulgarian, Moldovan & Romanian': '#9d174d',
  'Albanian & Macedonian': '#5b21b6',
  'Broadly Greek & Balkan': '#86198f',
  'Maltese': '#991b1b',
  'Southern Italian': '#b91c1c',
  'Portuguese & Galician': '#3f6212',
  'Slovenian': '#1d4ed8',
  'Broadly Central & Eastern European': '#4338ca',
  'Broadly European': '#6b7280'
};

export const ANCESTRY_HIERARCHY = [
  {
    group: 'European',
    pct: 57.7,
    color: '#0047ab',
    subgroups: [
      {
        name: 'British & Irish',
        pct: 51.7,
        leaves: [
          { name: 'Irish', pct: 24.3, color: '#116a46' },
          { name: 'English', pct: 23.0, color: '#0047ab' },
          { name: 'Scottish', pct: 4.4, color: '#006d77' }
        ]
      },
      {
        name: 'Greek & Balkan',
        pct: 3.9,
        leaves: [
          { name: 'Bulgarian, Moldovan & Romanian', pct: 2.4, color: '#9d174d' },
          { name: 'Albanian & Macedonian', pct: 1.5, color: '#5b21b6' }
        ]
      },
      {
        name: 'Italian & Maltese',
        pct: 1.1,
        leaves: [
          { name: 'Southern Italian', pct: 0.8, color: '#b91c1c' },
          { name: 'Maltese', pct: 0.3, color: '#991b1b' }
        ]
      },
      {
        name: 'Spanish & Portuguese',
        pct: 0.6,
        leaves: [
          { name: 'Portuguese & Galician', pct: 0.6, color: '#3f6212' }
        ]
      },
      {
        name: 'Central & Eastern European',
        pct: 0.4,
        leaves: [
          { name: 'Slovenian', pct: 0.4, color: '#1d4ed8' }
        ]
      }
    ]
  },
  {
    group: 'Western Asian & North African',
    pct: 42.3,
    color: '#d92d20',
    subgroups: [
      {
        name: 'Arab, Egyptian & Levantine',
        pct: 37.4,
        leaves: [
          { name: 'Levantine', pct: 37.4, color: '#d92d20' }
        ]
      },
      {
        name: 'Northern West Asian',
        pct: 4.9,
        leaves: [
          { name: 'Cypriot', pct: 4.9, color: '#c27803' }
        ]
      }
    ]
  }
];

export const PARENTAL_INHERITANCE = {
  maternalTotal: 51.4,
  paternalTotal: 48.6,
  maternal: [
    { name: 'Irish', pct: 24.3, color: '#116a46' },
    { name: 'English', pct: 22.7, color: '#0047ab' },
    { name: 'Scottish', pct: 4.4, color: '#006d77' }
  ],
  paternal: [
    { name: 'Levantine', pct: 37.4, color: '#d92d20' },
    { name: 'Cypriot', pct: 4.9, color: '#c27803' },
    { name: 'Greek & Balkan', pct: 3.9, color: '#9d174d' },
    { name: 'Italian & Maltese', pct: 1.1, color: '#b91c1c' },
    { name: 'Portuguese, Slovenian & English', pct: 1.3, color: '#3f6212' }
  ],
  phasingMatrix: [
    { pop: 'Irish', total: 24.3, maternal: 14.4, paternal: 0.0, inconclusive: 9.9, color: '#116a46' },
    { pop: 'English', total: 23.0, maternal: 18.2, paternal: 0.1, inconclusive: 4.7, color: '#0047ab' },
    { pop: 'Scottish', total: 4.4, maternal: 0.6, paternal: 0.0, inconclusive: 3.8, color: '#006d77' },
    { pop: 'Levantine', total: 37.4, maternal: 0.0, paternal: 25.9, inconclusive: 11.5, color: '#d92d20' },
    { pop: 'Cypriot', total: 4.9, maternal: 0.0, paternal: 1.5, inconclusive: 3.4, color: '#c27803' },
    { pop: 'Bulgarian, Moldovan & Romanian', total: 2.4, maternal: 0.0, paternal: 1.4, inconclusive: 1.0, color: '#9d174d' },
    { pop: 'Albanian & Macedonian', total: 1.5, maternal: 0.0, paternal: 1.2, inconclusive: 0.3, color: '#5b21b6' },
    { pop: 'Southern Italian', total: 0.8, maternal: 0.0, paternal: 0.2, inconclusive: 0.6, color: '#b91c1c' },
    { pop: 'Portuguese & Galician', total: 0.6, maternal: 0.0, paternal: 0.0, inconclusive: 0.6, color: '#3f6212' },
    { pop: 'Slovenian', total: 0.4, maternal: 0.0, paternal: 0.0, inconclusive: 0.4, color: '#1d4ed8' },
    { pop: 'Maltese', total: 0.3, maternal: 0.0, paternal: 0.1, inconclusive: 0.2, color: '#991b1b' }
  ]
};

// Curated trait gene loci (GRCh37/hg19 Mb coordinates matching 23andMe build)
export const TRAIT_LOCI = [
  { gene: 'OR2M7', chr: '1', pos: 248400000, band: '1q44', trait: 'Asparagus Odor Detection', result: 'Likely can smell', note: 'Olfactory receptor cluster governing detection of asparagus metabolites.' },
  { gene: 'EDAR', chr: '2', pos: 109510000, band: '2q12.3', trait: 'Hair Thickness', result: 'Less likely to have thick hair', note: 'Key regulator of hair shaft thickness and follicle morphology.' },
  { gene: 'LCT / MCM6', chr: '2', pos: 136608646, band: '2q21.3', trait: 'Lactose Intolerance', result: 'Likely intolerant', note: 'Enhancer locus controlling adult lactase persistence.' },
  { gene: 'PER2', chr: '2', pos: 239152678, band: '2q37.3', trait: 'Wake-Up Time', result: 'Likely to wake up around 8:39 am', note: 'Core circadian pacemaker gene influencing morningness/eveningness.' },
  { gene: 'TAS2R38', chr: '7', pos: 141672604, band: '7q34', trait: 'Bitter Taste', result: 'Likely can taste', note: 'Bitter taste receptor (PTC/PROP sensitivity).' },
  { gene: 'OR6A2', chr: '11', pos: 6924000, band: '11p15.4', trait: 'Cilantro Taste Aversion', result: 'Slightly higher odds of disliking cilantro', note: 'Olfactory receptor sensitive to soapy aldehydes in coriander.' },
  { gene: 'ACTN3', chr: '11', pos: 66328095, band: '11q13.2', trait: 'Muscle Composition', result: 'Common in elite power athletes', note: 'Fast-twitch alpha-actinin-3 skeletal muscle fiber protein.' },
  { gene: 'ALDH2', chr: '12', pos: 112241766, band: '12q24.12', trait: 'Alcohol Flush Reaction', result: 'Unlikely to flush', note: 'Aldehyde dehydrogenase 2 enzyme clearing acetaldehyde.' },
  { gene: 'HERC2 / OCA2', chr: '15', pos: 28365618, band: '15q13.1', trait: 'Eye Color', result: 'Likely brown or hazel eyes', note: 'Primary enhancer regulating iris melanin expression.' },
  { gene: 'CYP1A2', chr: '15', pos: 75041917, band: '15q24.1', trait: 'Caffeine Consumption', result: 'Likely to consume less', note: 'Hepatic cytochrome P450 enzyme governing caffeine metabolism.' },
  { gene: 'ABCC11', chr: '16', pos: 48258198, band: '16q12.1', trait: 'Earwax Type', result: 'Likely wet earwax', note: 'Apocrine gland transporter determining wet vs. dry cerumen.' }
];

export const LEVANTINE_GENETIC_GROUPS = [
  { name: 'Northwestern Lebanon', strength: 'Very Close', area: 'Mount Lebanon slopes (Beirut–Tripoli)', notes: 'Predominantly Maronite Catholic community · Common Y-DNA: J-L26, E-M78, J-CTS5368' },
  { name: 'Qadisha Valley & Northern Mount Lebanon', strength: 'Close', area: 'Qadisha Valley & northern Mount Lebanon', notes: 'Historic Maronite Catholic mountain villages · Common mtDNA: H13a1, U3b, H5b' },
  { name: 'Wadi al-Nasara & Homs', strength: 'Distant', area: 'Western Syria ("Valley of Christians")', notes: 'Greater Homs & Wadi al-Nasara Christian communities' },
  { name: 'Zahlé & Southern Beqaa Valley Uplands', strength: 'Distant', area: 'Zahlé & Wadi al-Taym (west of Mt. Hermon)', notes: 'Predominantly Christian upland towns · Common Y-DNA: J-L26, E-M123' },
  { name: 'Central West Syria', strength: 'Distant', area: 'Wadi al-Nasara, Fairuzah & Zaidal (Homs)', notes: 'Greek Orthodox / Antiochian & Syriac Christian heritage' },
  { name: 'Southern Beqaa Valley & Greater Damascus', strength: 'Distant', area: 'Damascus, Beqaa Valley & road to Beirut', notes: 'Greek Orthodox, Melkite Catholic & Maronite communities · Common Y-DNA: J-L26' },
  { name: 'Aleppo Plateau', strength: 'Distant', area: 'Aleppo & northern coastal foothills, Syria', notes: 'Northern Levant plateau · Common Y-DNA: J-L26, R-L23, J-CTS5368' }
];

export const SUBREGIONS = {
  levant: [
    { country: 'Lebanon', items: [
      { name: 'Beirut Governorate', score: 5.0 },
      { name: 'Mount Lebanon Governorate', score: 4.0 },
      { name: 'Beqaa Governorate', score: 2.4 },
      { name: 'North Governorate', score: 2.3 },
      { name: 'South Governorate', score: 1.0 }
    ]},
    { country: 'Syria', items: [
      { name: 'Damascus Governorate', score: 5.0 },
      { name: 'Aleppo Governorate', score: 2.7 },
      { name: 'Homs Governorate', score: 2.5 },
      { name: 'Tartus Governorate', score: 1.5 }
    ]}
  ],
  ireland: [
    { country: 'Republic of Ireland (10 of 26)', items: [
      { name: 'County Dublin', score: 5.0 },
      { name: 'County Cork', score: 4.2 },
      { name: 'County Galway', score: 3.5 },
      { name: 'County Mayo', score: 3.4 },
      { name: 'County Donegal', score: 3.2 },
      { name: 'County Kerry', score: 2.8 },
      { name: 'County Cavan', score: 1.8 },
      { name: 'County Tipperary', score: 1.7 },
      { name: 'County Limerick', score: 1.7 },
      { name: 'County Leitrim', score: 1.4 }
    ]},
    { country: 'Northern Ireland (6 of 26)', items: [
      { name: 'Belfast', score: 5.0 },
      { name: 'Derry', score: 1.7 },
      { name: 'Armagh', score: 0.4 },
      { name: 'County Down', score: 0.4 },
      { name: 'Omagh', score: 0.3 },
      { name: 'Carrickfergus', score: 0.2 }
    ]}
  ],
  england: [
    { country: 'England (10 of 85)', items: [
      { name: 'Cumbria', score: 5.0 },
      { name: 'Tyne and Wear', score: 3.7 },
      { name: 'Greater London', score: 3.4 },
      { name: 'Merseyside', score: 1.9 },
      { name: 'Norfolk', score: 1.4 },
      { name: 'County Durham', score: 1.3 },
      { name: 'Essex', score: 1.3 },
      { name: 'South Yorkshire', score: 1.3 },
      { name: 'Surrey', score: 1.3 },
      { name: 'Leicestershire', score: 1.1 }
    ]}
  ],
  scotland: [
    { country: 'Scotland (10 of 32)', items: [
      { name: 'Glasgow City', score: 5.0 },
      { name: 'Edinburgh', score: 1.5 },
      { name: 'Fife', score: 0.9 },
      { name: 'Dundee City', score: 0.9 },
      { name: 'Inverclyde', score: 0.9 },
      { name: 'North Lanarkshire', score: 0.7 },
      { name: 'Renfrewshire', score: 0.7 },
      { name: 'Aberdeen City', score: 0.5 },
      { name: 'Na h-Eileanan an Iar', score: 0.5 },
      { name: 'Aberdeenshire', score: 0.5 }
    ]}
  ]
};

export const ANCESTRY_TIMELINE = [
  { pop: 'Levantine', pct: 37.4, genStart: 1, genEnd: 3, yearStart: 1910, yearEnd: 1970, color: '#d92d20' },
  { pop: 'Irish', pct: 24.3, genStart: 2, genEnd: 4, yearStart: 1880, yearEnd: 1940, color: '#116a46' },
  { pop: 'English', pct: 23.0, genStart: 3, genEnd: 5, yearStart: 1850, yearEnd: 1910, color: '#0047ab' },
  { pop: 'Cypriot', pct: 4.9, genStart: 4, genEnd: 7, yearStart: 1790, yearEnd: 1880, color: '#c27803' },
  { pop: 'Scottish', pct: 4.4, genStart: 5, genEnd: 8, yearStart: 1760, yearEnd: 1850, color: '#006d77' },
  { pop: 'Bulgarian, Moldovan & Romanian', pct: 2.4, genStart: 5, genEnd: 8, yearStart: 1760, yearEnd: 1850, color: '#9d174d' },
  { pop: 'Albanian & Macedonian', pct: 1.5, genStart: 5, genEnd: 8, yearStart: 1760, yearEnd: 1850, color: '#5b21b6' },
  { pop: 'Southern Italian', pct: 0.8, genStart: 5, genEnd: 8, yearStart: 1760, yearEnd: 1850, color: '#b91c1c' },
  { pop: 'Portuguese & Galician', pct: 0.6, genStart: 5, genEnd: 8.5, yearStart: 1730, yearEnd: 1850, color: '#3f6212' },
  { pop: 'Slovenian', pct: 0.4, genStart: 5, genEnd: 8.5, yearStart: 1730, yearEnd: 1850, color: '#1d4ed8' },
  { pop: 'Maltese', pct: 0.3, genStart: 6, genEnd: 8.5, yearStart: 1730, yearEnd: 1820, color: '#991b1b' }
];

export const HISTORICAL_MATCHES = [
  { name: 'Johannes Corvinus', group: 'Hungarian Royalty', dna: 0.08, start: 1473, end: 1504, era: '1473–1504 CE', country: 'Croatia', interesting: true },
  { name: 'St. Brice\'s Day Massacre Victim VK259', group: 'The Viking Age', dna: 0.08, start: 900, end: 1100, era: '900–1100 CE', country: 'United Kingdom', interesting: true },
  { name: 'Late Roman Age Individual VK521', group: 'The Viking Age', dna: 0.08, start: 200, end: 400, era: '200–400 CE', country: 'Denmark', interesting: false },
  { name: 'Early Migration Period Chieftain DA119', group: 'Ancient Eurasian Steppe', dna: 0.07, start: 375, end: 500, era: '375–500 CE', country: 'Slovakia', interesting: true },
  { name: 'St. Brice\'s Day Massacre Victim VK168', group: 'The Viking Age', dna: 0.07, start: 880, end: 1002, era: '880–1002 CE', country: 'United Kingdom', interesting: true },
  { name: 'Late Carpathian Sarmatian TIV-6', group: 'Carpathian Basin Sarmatians', dna: 0.07, start: 370, end: 430, era: '370–430 CE', country: 'Hungary', interesting: false },
  { name: 'Viking Age Individual VK30', group: 'The Viking Age', dna: 0.07, start: 900, end: 1200, era: '900–1200 CE', country: 'Sweden', interesting: false },
  { name: 'Viking Age Individual VK335', group: 'The Viking Age', dna: 0.07, start: 800, end: 1100, era: '800–1100 CE', country: 'Sweden', interesting: false },
  { name: 'Gepidic Period Individual RKO002', group: 'Medieval Avars', dna: 0.07, start: 400, end: 600, era: '400–600 CE', country: 'Hungary', interesting: false },
  { name: 'Early Carpathian Sarmatian KSZN-10321', group: 'Carpathian Basin Sarmatians', dna: 0.06, start: 61, end: 206, era: '61–206 CE', country: 'Hungary', interesting: true },
  { name: 'Late Carpathian Sarmatian OFU-168', group: 'Carpathian Basin Sarmatians', dna: 0.06, start: 127, end: 232, era: '127–232 CE', country: 'Hungary', interesting: true },
  { name: 'St. Brice\'s Day Massacre Victim VK151', group: 'The Viking Age', dna: 0.06, start: 880, end: 1002, era: '880–1002 CE', country: 'United Kingdom', interesting: true },
  { name: 'St. Brice\'s Day Massacre Victim VK177', group: 'The Viking Age', dna: 0.06, start: 880, end: 1002, era: '880–1002 CE', country: 'United Kingdom', interesting: true },
  { name: 'Vendel Period Seafaring Warrior VK489', group: 'The Viking Age', dna: 0.06, start: 700, end: 800, era: '700–800 CE', country: 'Estonia', interesting: false },
  { name: 'Late Iron Age Goth PL053', group: 'Late Iron Age Goths', dna: 0.06, start: 200, end: 250, era: '200–250 CE', country: 'Poland', interesting: false },
  { name: 'Viking Age Individual VK352', group: 'The Viking Age', dna: 0.06, start: 800, end: 1100, era: '800–1100 CE', country: 'Sweden', interesting: false },
  { name: 'Viking Age Individual VK402', group: 'The Viking Age', dna: 0.06, start: 900, end: 1200, era: '900–1200 CE', country: 'Sweden', interesting: false },
  { name: 'Bronze Age Central Steppe I4790', group: 'South & Central Asia', dna: 0.06, start: -1527, end: -1439, era: '1527–1439 BCE', country: 'Kazakhstan', interesting: false },
  { name: 'Late Iron Age Goth PL065', group: 'Late Iron Age Goths', dna: 0.06, start: 200, end: 300, era: '200–300 CE', country: 'Poland', interesting: false },
  { name: 'Tian Shan Saka Nomad DA47', group: 'Ancient Eurasian Steppe', dna: 0.06, start: -344, end: 10, era: '344 BCE–10 CE', country: 'Kyrgyzstan', interesting: false },
  { name: 'Iron Age Scythian DA194', group: 'Ancient Eurasian Steppe', dna: 0.06, start: -513, end: -211, era: '513–211 BCE', country: 'Hungary', interesting: false }
];

// Exact leaf-level chromosome painting coordinates (in base pairs) from 23andMe CSV.
export const CHROMOSOMES = [
  {
    id: '1', length: 249250621, centromere: 125000000,
    maternal: [{ start: 752721, end: 249222527, pop: 'English' }],
    paternal: [
      { start: 752721, end: 30759956, pop: 'Levantine' },
      { start: 30759956, end: 61660050, pop: 'Broadly Western Asian & North African' },
      { start: 61660050, end: 88225959, pop: 'Cypriot' },
      { start: 88225959, end: 93680515, pop: 'Broadly Western Asian & North African' },
      { start: 93680515, end: 102090174, pop: 'Broadly European' },
      { start: 102090174, end: 103682794, pop: 'Broadly Greek & Balkan' },
      { start: 103682794, end: 186376799, pop: 'Bulgarian, Moldovan & Romanian' },
      { start: 186376799, end: 188265731, pop: 'Broadly European' },
      { start: 188265731, end: 216671992, pop: 'Cypriot' },
      { start: 216671992, end: 231988745, pop: 'Broadly Western Asian & North African' },
      { start: 231988745, end: 249222527, pop: 'Levantine' }
    ]
  },
  { id: '2', length: 243199373, centromere: 93300000, maternal: [{ start: 11944, end: 243041411, pop: 'Irish' }], paternal: [{ start: 11944, end: 243041411, pop: 'Levantine' }] },
  {
    id: '3', length: 198022430, centromere: 91000000,
    maternal: [{ start: 66206, end: 56566061, pop: 'Irish' }, { start: 56566061, end: 197840413, pop: 'English' }],
    paternal: [
      { start: 66206, end: 68524270, pop: 'Levantine' },
      { start: 68524270, end: 70039781, pop: 'Broadly Greek & Balkan' },
      { start: 70039781, end: 111725144, pop: 'Albanian & Macedonian' },
      { start: 111725144, end: 116822552, pop: 'Broadly Greek & Balkan' },
      { start: 116822552, end: 140251501, pop: 'Broadly European' },
      { start: 140251501, end: 197840413, pop: 'Levantine' }
    ]
  },
  { id: '4', length: 191154276, centromere: 50400000, maternal: [{ start: 73071, end: 190915650, pop: 'English' }], paternal: [{ start: 73071, end: 190915650, pop: 'Levantine' }] },
  { id: '5', length: 180915260, centromere: 48400000, maternal: [{ start: 14782, end: 180696860, pop: 'English' }], paternal: [{ start: 14782, end: 180696860, pop: 'Levantine' }] },
  {
    id: '6', length: 171115067, centromere: 61000000,
    maternal: [{ start: 174798, end: 170919470, pop: 'Scottish' }],
    paternal: [
      { start: 174798, end: 39018577, pop: 'Levantine' },
      { start: 39018577, end: 81215440, pop: 'Bulgarian, Moldovan & Romanian' },
      { start: 81215440, end: 90584424, pop: 'Maltese' },
      { start: 90584424, end: 170919470, pop: 'Levantine' }
    ]
  },
  {
    id: '7', length: 159138663, centromere: 59900000,
    maternal: [{ start: 43748, end: 144804245, pop: 'English' }, { start: 144804245, end: 159124173, pop: 'Broadly British & Irish' }],
    paternal: [{ start: 43748, end: 98579919, pop: 'Levantine' }, { start: 98579919, end: 133164792, pop: 'Cypriot' }, { start: 133164792, end: 159124173, pop: 'Levantine' }]
  },
  {
    id: '8', length: 146364022, centromere: 45600000,
    maternal: [{ start: 170692, end: 146292681, pop: 'Irish' }],
    paternal: [{ start: 170692, end: 5372378, pop: 'Levantine' }, { start: 5372378, end: 56852496, pop: 'Broadly European' }, { start: 56852496, end: 146292681, pop: 'Levantine' }]
  },
  { id: '9', length: 141213431, centromere: 49000000, maternal: [{ start: 126903, end: 141068637, pop: 'Irish' }], paternal: [{ start: 126903, end: 141068637, pop: 'Levantine' }] },
  {
    id: '10', length: 135534747, centromere: 40200000,
    maternal: [{ start: 131716, end: 135434303, pop: 'Irish' }],
    paternal: [{ start: 131716, end: 127934162, pop: 'Cypriot' }, { start: 127934162, end: 135434303, pop: 'Maltese' }]
  },
  { id: '11', length: 135006516, centromere: 53700000, maternal: [{ start: 198986, end: 134945120, pop: 'Irish' }], paternal: [{ start: 198986, end: 134945120, pop: 'Levantine' }] },
  { id: '12', length: 133851895, centromere: 35800000, maternal: [{ start: 190980, end: 133801770, pop: 'English' }], paternal: [{ start: 190980, end: 133801770, pop: 'Levantine' }] },
  {
    id: '13', length: 115169878, centromere: 17900000,
    maternal: [{ start: 19503422, end: 115106996, pop: 'Irish' }],
    paternal: [
      { start: 19503422, end: 92878656, pop: 'Levantine' },
      { start: 92878656, end: 95788718, pop: 'Broadly European' },
      { start: 95788718, end: 105172434, pop: 'Broadly Greek & Balkan' },
      { start: 105172434, end: 115106996, pop: 'Levantine' }
    ]
  },
  { id: '14', length: 107349540, centromere: 17600000, maternal: [{ start: 19108923, end: 107282024, pop: 'Irish' }], paternal: [{ start: 19108923, end: 107282024, pop: 'Levantine' }] },
  { id: '15', length: 102531392, centromere: 19000000, maternal: [{ start: 20878067, end: 102398631, pop: 'Irish' }], paternal: [{ start: 20878067, end: 102398631, pop: 'Levantine' }] },
  { id: '16', length: 90354753, centromere: 36600000, maternal: [{ start: 89659, end: 90153346, pop: 'English' }], paternal: [{ start: 89659, end: 90153346, pop: 'Levantine' }] },
  {
    id: '17', length: 81195210, centromere: 24000000,
    maternal: [{ start: 2220, end: 81151539, pop: 'Scottish' }],
    paternal: [
      { start: 2220, end: 39196381, pop: 'Broadly European' },
      { start: 39196381, end: 52857880, pop: 'Broadly Central & Eastern European' },
      { start: 52857880, end: 57421666, pop: 'Broadly European' },
      { start: 57421666, end: 81151539, pop: 'Levantine' }
    ]
  },
  {
    id: '18', length: 78077248, centromere: 17200000,
    maternal: [{ start: 134177, end: 78010620, pop: 'Irish' }],
    paternal: [
      { start: 134177, end: 5664552, pop: 'Cypriot' },
      { start: 5664552, end: 27012366, pop: 'Broadly Western Asian & North African' },
      { start: 27012366, end: 78010620, pop: 'Levantine' }
    ]
  },
  { id: '19', length: 59128983, centromere: 26500000, maternal: [{ start: 247265, end: 59097933, pop: 'Irish' }], paternal: [{ start: 247265, end: 59097933, pop: 'Levantine' }] },
  {
    id: '20', length: 63025520, centromere: 27500000,
    maternal: [{ start: 61098, end: 62960292, pop: 'Irish' }],
    paternal: [{ start: 61098, end: 48917251, pop: 'Levantine' }, { start: 48917251, end: 62960292, pop: 'Albanian & Macedonian' }]
  },
  { id: '21', length: 48129895, centromere: 13200000, maternal: [{ start: 14359894, end: 48099610, pop: 'Irish' }], paternal: [{ start: 14359894, end: 48099610, pop: 'Levantine' }] },
  { id: '22', length: 51304566, centromere: 14700000, maternal: [{ start: 17901683, end: 51214796, pop: 'Irish' }], paternal: [{ start: 17901683, end: 51214796, pop: 'Levantine' }] },
  { id: 'X', length: 155270560, centromere: 60600000, maternal: [{ start: 2700157, end: 154854338, pop: 'English' }], paternal: [] }
];

export const ATLAS_REGIONS = [
  {
    id: 'levant', name: 'Levantine', group: 'Western Asian & North African', pct: 37.4,
    color: '#d92d20', strand: 'Paternal',
    chrs: ['chr2', 'chr4', 'chr5', 'chr9', 'chr11', 'chr12', 'chr14–16', 'chr19', 'chr21–22'],
    story: 'Anchored in Northwestern Lebanon (Very Close — Mount Lebanon slopes between Beirut & Tripoli) and Qadisha Valley (Close), with 5 Lebanese governorates and 4 Syrian governorates matched.'
  },
  {
    id: 'ireland', name: 'Irish', group: 'European · British & Irish', pct: 24.3,
    color: '#116a46', strand: 'Maternal',
    chrs: ['chr2', 'chr3', 'chr8–11', 'chr13–15', 'chr18–22'],
    story: 'Spans 16 matched administrative regions across the Republic of Ireland (strongest: Dublin 5.0, Cork 4.2, Galway 3.5, Mayo 3.4, Donegal 3.2) and Northern Ireland (Belfast 5.0, Derry 1.7).'
  },
  {
    id: 'england', name: 'English', group: 'European · British & Irish', pct: 23.0,
    color: '#0047ab', strand: 'Maternal',
    chrs: ['chr1', 'chr3', 'chr4', 'chr5', 'chr7', 'chr12', 'chr16', 'chrX'],
    story: 'Covers 100% of your maternal X chromosome and chr1, with strongest English regional matches in Cumbria (5.0), Tyne and Wear (3.7), Greater London (3.4), and Merseyside (1.9).'
  },
  {
    id: 'cyprus', name: 'Cypriot', group: 'Western Asian & North African', pct: 4.9,
    color: '#c27803', strand: 'Paternal',
    chrs: ['chr1', 'chr7', 'chr10', 'chr18'],
    story: 'Northern West Asian signature (4.9%, Gen 4–7). Paints 94% of your paternal chromosome 10 (127.8 Mb), alongside major blocks on chr1 and chr7.'
  },
  {
    id: 'scotland', name: 'Scottish', group: 'European · British & Irish', pct: 4.4,
    color: '#006d77', strand: 'Maternal',
    chrs: ['chr6', 'chr17'],
    story: 'Appears cleanly as the complete maternal copies of chr6 and chr17, with strongest Scottish matches in Glasgow City (5.0), Edinburgh (1.5), Fife (0.9), and Dundee (0.9).'
  },
  {
    id: 'balkans-east', name: 'Bulgarian, Moldovan & Romanian', group: 'European · Greek & Balkan', pct: 2.4,
    color: '#9d174d', strand: 'Paternal',
    chrs: ['chr1', 'chr6'],
    story: 'Eastern Balkan ancestry on your paternal strand (Gen 5–8) — an 82.7 Mb block across chr1 and a 42.2 Mb block on chr6.'
  },
  {
    id: 'balkans-west', name: 'Albanian & Macedonian', group: 'European · Greek & Balkan', pct: 1.5,
    color: '#5b21b6', strand: 'Paternal',
    chrs: ['chr3', 'chr20'],
    story: 'Western Balkan ancestry on your paternal chromatid (Gen 5–8): 41.7 Mb across chr3 and 14.0 Mb on chr20.'
  },
  {
    id: 'italy-malta', name: 'Southern Italian & Maltese', group: 'European · Italian & Maltese', pct: 1.1,
    color: '#b91c1c', strand: 'Paternal',
    chrs: ['chr6', 'chr10'],
    story: '0.8% Southern Italian (Gen 5–8) and 0.3% Maltese (Gen 6–8+), appearing on chr6 and the q-arm tip of chr10.'
  },
  {
    id: 'iberia', name: 'Portuguese & Galician', group: 'European · Spanish & Portuguese', pct: 0.6,
    color: '#3f6212', strand: 'Paternal',
    chrs: ['Summary report'],
    story: '0.6% Iberian ancestry (Gen 5–8+, ~1730–1850) assigned to the paternal side.'
  },
  {
    id: 'slovenia', name: 'Slovenian', group: 'European · Central & Eastern', pct: 0.4,
    color: '#1d4ed8', strand: 'Paternal',
    chrs: ['chr17'],
    story: '0.4% Central & Eastern European ancestry (Gen 5–8+, ~1730–1850) reflected on paternal chr17.'
  }
];

export const TRAITS_DATA = [
  // Wellness (8)
  { name: 'Alcohol Flush Reaction', result: 'Unlikely to flush', category: 'wellness', tag: 'Metabolism', tone: 'positive' },
  { name: 'Caffeine Consumption', result: 'Likely to consume less', category: 'wellness', tag: 'Metabolism', tone: 'neutral' },
  { name: 'Deep Sleep', result: 'Less likely to be a deep sleeper', category: 'wellness', tag: 'Sleep', tone: 'caution' },
  { name: 'Genetic Weight', result: 'Predisposed to weigh about average', category: 'wellness', tag: 'Body', tone: 'neutral' },
  { name: 'Lactose Intolerance', result: 'Likely intolerant', category: 'wellness', tag: 'Diet', tone: 'caution' },
  { name: 'Muscle Composition', result: 'Common in elite power athletes', category: 'wellness', tag: 'Performance', tone: 'standout' },
  { name: 'Saturated Fat and Weight', result: 'Likely similar weight', category: 'wellness', tag: 'Diet', tone: 'neutral' },
  { name: 'Sleep Movement', result: 'Likely more than average movement', category: 'wellness', tag: 'Sleep', tone: 'caution' },

  // Senses & Taste (7)
  { name: 'Ability to Match Musical Pitch', result: 'About a 50/50 chance of being able to match a musical pitch', category: 'senses', tag: 'Hearing', tone: 'coinflip' },
  { name: 'Asparagus Odor Detection', result: 'Likely can smell', category: 'senses', tag: 'Smell', tone: 'standout' },
  { name: 'Bitter Taste', result: 'Likely can taste', category: 'senses', tag: 'Taste', tone: 'positive' },
  { name: 'Cilantro Taste Aversion', result: 'Slightly higher odds of disliking cilantro', category: 'senses', tag: 'Taste', tone: 'caution' },
  { name: 'Ice Cream Flavor Preference', result: 'About a 50/50 chance of preferring vanilla or chocolate ice cream', category: 'senses', tag: 'Taste', tone: 'coinflip' },
  { name: 'Misophonia', result: 'Average odds of hating chewing sounds', category: 'senses', tag: 'Hearing', tone: 'neutral' },
  { name: 'Sweet vs. Salty', result: 'Likely prefers salty', category: 'senses', tag: 'Taste', tone: 'standout' },

  // Appearance (20)
  { name: 'Back Hair', result: 'Likely little upper back hair', category: 'appearance', tag: 'Hair', tone: 'neutral' },
  { name: 'Bald Spot', result: 'Likely no bald spot', category: 'appearance', tag: 'Hair', tone: 'positive' },
  { name: 'Cheek Dimples', result: 'Likely no dimples', category: 'appearance', tag: 'Face', tone: 'neutral' },
  { name: 'Cleft Chin', result: 'Likely no cleft chin', category: 'appearance', tag: 'Face', tone: 'neutral' },
  { name: 'Earlobe Type', result: 'Likely detached earlobes', category: 'appearance', tag: 'Ears', tone: 'neutral' },
  { name: 'Early Hair Loss', result: 'Likely no hair loss', category: 'appearance', tag: 'Hair', tone: 'positive' },
  { name: 'Eye Color', result: 'Likely brown or hazel eyes', category: 'appearance', tag: 'Eyes', tone: 'neutral' },
  { name: 'Finger Length Ratio', result: 'Likely ring finger longer', category: 'appearance', tag: 'Body', tone: 'neutral' },
  { name: 'Freckles', result: 'Likely little freckling', category: 'appearance', tag: 'Skin', tone: 'neutral' },
  { name: 'Hair Photobleaching', result: 'More likely to experience hair photobleaching', category: 'appearance', tag: 'Hair', tone: 'standout' },
  { name: 'Hair Texture', result: 'Likely straight or wavy', category: 'appearance', tag: 'Hair', tone: 'neutral' },
  { name: 'Hair Thickness', result: 'Less likely to have thick hair', category: 'appearance', tag: 'Hair', tone: 'neutral' },
  { name: 'Light or Dark Hair', result: 'Likely dark', category: 'appearance', tag: 'Hair', tone: 'neutral' },
  { name: 'Newborn Hair', result: 'Likely little baby hair', category: 'appearance', tag: 'Hair', tone: 'neutral' },
  { name: 'Red Hair', result: 'Likely no red hair', category: 'appearance', tag: 'Hair', tone: 'neutral' },
  { name: 'Skin Pigmentation', result: 'Likely lighter skin', category: 'appearance', tag: 'Skin', tone: 'neutral' },
  { name: 'Stretch Marks', result: 'Less likely to have stretch marks', category: 'appearance', tag: 'Skin', tone: 'positive' },
  { name: 'Toe Length Ratio', result: 'Likely big toe longer', category: 'appearance', tag: 'Body', tone: 'neutral' },
  { name: 'Unibrow', result: 'Likely at least a little unibrow', category: 'appearance', tag: 'Face', tone: 'neutral' },
  { name: 'Widow\'s Peak', result: 'Likely no widow\'s peak', category: 'appearance', tag: 'Hair', tone: 'neutral' },

  // Behavior, Body & Quirks (10)
  { name: 'Bunions', result: 'Less likely than average to have had a bunion', category: 'quirks', tag: 'Body', tone: 'positive' },
  { name: 'Dandruff', result: 'More likely to get dandruff', category: 'quirks', tag: 'Skin', tone: 'caution' },
  { name: 'Earwax Type', result: 'Likely wet earwax', category: 'quirks', tag: 'Body', tone: 'neutral' },
  { name: 'Fear of Heights', result: 'Less likely than average to be afraid of heights', category: 'quirks', tag: 'Mind', tone: 'positive' },
  { name: 'Fear of Public Speaking', result: 'About a 50/50 chance of having a fear of public speaking', category: 'quirks', tag: 'Mind', tone: 'coinflip' },
  { name: 'Flat Feet', result: 'Less likely than average to have flat feet', category: 'quirks', tag: 'Body', tone: 'positive' },
  { name: 'Mosquito Bite Frequency', result: 'Likely bitten more often than others', category: 'quirks', tag: 'Quirk', tone: 'caution' },
  { name: 'Motion Sickness', result: 'Less likely to experience motion sickness', category: 'quirks', tag: 'Body', tone: 'positive' },
  { name: 'Photic Sneeze Reflex', result: 'Likely no photic sneeze reflex', category: 'quirks', tag: 'Quirk', tone: 'neutral' },
  { name: 'Wake-Up Time', result: 'Likely to wake up around 8:39 am', category: 'quirks', tag: 'Rhythm', tone: 'standout' }
];

// Complete 5-generation 2025 & 2023 Family Tree graphs
export const LEEDS_CLUSTERS = [
  {
    code: 'CLUSTER A', side: 'Maternal · Joan D. Reid', confidence: 99, color: '#116a46',
    origin: 'Hackney / Shoreditch → Sleaford (Lincs) → Dunmow (Essex)',
    ancestors: 'James William Reid (1901–1961) × Louisa Annie Poole (1897–1972) · m. Mar 1920 Shoreditch (1c/178)',
    matches: 'Julie S (542 cM + 66 cM X) · David Hoskins (346 cM + 56.6 cM X) · Kirsty S (303 cM + 65.3 cM X) · J Chapman (2.71%)',
    proof: 'GRO birth/marriage/death records + 10-child migration trail (Joyce E. b. 1929 Sleaford, m. 1951 Dunmow) + shared mtDNA H & X-DNA.'
  },
  {
    code: 'CLUSTER B', side: 'Maternal · Thomas McCabe', confidence: 98, color: '#0047ab',
    origin: 'Castleblayney (Co. Monaghan) · Cavan – Louth Border → Essex',
    ancestors: 'Thomas McCabe (Castleblayney, Monaghan) × Joan D. Reid (m. Jun 1957 Dunmow [null] & Dec 1973 Barking 5A/94)',
    matches: 'William Duggan (227 cM, lists McCabe, Duggan, O\'Shea, Dolan) · Scott Austin (53 cM Chr 9, linked via William P. Byrne [McCabe]) · McGinn (1904 Castleblayney) · Broderick · Thornton (Louth)',
    proof: 'Family link to Castleblayney locks directly onto the 1904 Castleblayney McGinn × McCabe record + 3 Castleblayney Thomas McCabe birth PDFs (1908, 1917, 1924) + Cavan–Monaghan DNA cluster.'
  },
  {
    code: 'CLUSTER C1', side: 'Paternal · Hreiz (حريز) & Ballan (بلان)', confidence: 100, color: '#d92d20',
    origin: 'Al-Barraniyeh (Baalbek) · Mar Mikhael (Zahlé) · Homs (Syria) · Beirut',
    ancestors: 'Iskandar Hreiz × Jameele Ballan (Homs) → Toufic Iskandar Hreiz × Lucille Fouad Arbid → Fredy & Joyce Hariz → Toufic & Patrick Hariz',
    matches: 'Carine Wiersma (326 cM, 115.6 cM Chr 9 — 88% via Joyce Hariz) · Ziad Haddad (0.97%, Baalbek) · RG (0.68%, Beirut) · Chloe Waked (56 cM)',
    proof: '100% Baalbek Nofous (Toufic, Patrick, Fredy, Joyce, Lucia/Lucille Arbid) + 100% Mar Mikhael Zahlé Nofous (Antoinette daughter of Iskandar Hreiz & Jamileh Ballan of Homs).'
  },
  {
    code: 'CLUSTER C2', side: 'Paternal · Fakhry / Arbid (Bsharri – Deir el-Ahmar)', confidence: 96, color: '#9d174d',
    origin: 'Bsharri (Qadisha Valley) & Deir el-Ahmar / Btedعي (Baalbek) → Beirut → Mexico City',
    ancestors: 'Fouad Arbid × Wadi3a Fakhry (وديعة فخري) → Lucille Fouad Arbid + Bsharri Maronite clans (Kayrouz · Succar · Habchy · Haddad Abed)',
    matches: 'Silvia Haddad Abed (99 cM, Mexico) · Charles H (52 cM) · Yara Succar (52 cM) · Charbel Habchy · Joseph Kayrouz',
    proof: 'آل فخري (Fakhry) is the premier Bsharri–Deir el-Ahmar (Baalbek) Maronite clan intermarried with Kayrouz, Succar & Habchy — solving your Close Qadisha Valley group!'
  },
  {
    code: 'LINEAGE D', side: 'Paternal · Mosca Daimsis (موسكا دمسيس / Μόσχα)', confidence: 100, color: '#c27803',
    origin: 'Lesbos (Aegean) · Mersin (Cilicia) · Syria → Baalbek / Beirut & Montreal Diaspora',
    ancestors: 'Antoine Daimsis (أنطوان دمسيس) × Victoria Kyriakos (فيكتوريا كيرياكوس) → Mosca, Stephanos A. & Frazia Daimsis',
    matches: 'Baalbek Nofous record (100%) + Montreal HCGM siblings (Stephanos A. & Frazia Daimsis) + Chr 10 127.8 Mb Cypriot + 3.9% Balkan',
    proof: 'Lebanese civil registry proves Mosca\'s parents are Antoine Daimsis × Victoria Kyriakos (100% Greek; rules out Irish "Dempsey" 99.5%); grandfather likely Stefanos Sr. (85%).'
  },
  {
    code: 'CLUSTER E', side: 'Paternal · Eastern Aegean, Cyprus & Hatay', confidence: 90, color: '#006d77',
    origin: 'Samos (Mitilinii) · Patmos · Rhodes · Nicosia · Samandağ (Hatay) · Tartus',
    ancestors: '19 Greek, 4 Cypriot & 13 Turkish/Hatay matches across your 5,000 relatives',
    matches: 'Kayleigh Preston (26 cM, Mitilinii/Samos — founded by Lesbos settlers) · Sheryl Namee (Patmos/Tripoli) · Connie Minadakis (Rhodes/Crete) · Marla N (Samandağ/Tartus) · Sylvie Bachour (Cyprus/Syria)',
    proof: 'Direct Eastern Aegean + Cyprus + Gulf of Iskenderun (Hatay/Mersin) matches independently corroborate Mosca Daimsis\'s Lesbos/Mersin/Syrian origins.'
  }
];

export const CONFESSIONAL_BREAKDOWN = [
  {
    code: 'RITE 01',
    tradition: 'Maronite Catholic (الموارنة)',
    communion: 'Syriac-Antiochian Rite · Full Communion with Rome',
    color: '#9d174d',
    confidence: 98,
    regions: 'Bsharri & Qadisha Valley → Deir el-Ahmar & Btedعي (15 km NW of Baalbek) → Baalbek & Mexico Diaspora',
    familySurnames: 'Fakhry (وديعة فخري · 266 Deir el-Ahmar voters) · Arbid (لوسيل فؤاد عربيد)',
    matchSurnames: 'Kayrouz · Succar · Habchy · Haddad Abed',
    dnaSignal: 'Isolated Mountain Levantine — powers Very Close NW Lebanon & Close Qadisha Valley Genetic Groups.'
  },
  {
    code: 'RITE 02',
    tradition: 'Melkite Greek Catholic (الروم الكاثوليك)',
    communion: 'Byzantine Rite · Joined Rome in 1724 ("Catholic" in Lebanon/Syria)',
    color: '#d92d20',
    confidence: 90,
    regions: 'Zahlé (Mar Mikhael [64], Haouch El-Oumara, Maallaqa — 105 Hreiz voters) & Baalbek (Al-Barraniyeh / St. Barbara)',
    familySurnames: 'Hreiz / Hariz (حريز — Iskandar, Toufic Sr., Antoinette, Fredy, Joyce, Toufic, Patrick)',
    matchSurnames: 'Khawam (كلود خوام) · Haddad (Baalbek) · Waked',
    dnaSignal: 'Interior Beqaa–Damascus Corridor — powers Close Lebanon Valley, Central-Eastern Lebanon & Damascus (5.0).'
  },
  {
    code: 'RITE 03',
    tradition: 'Greek Orthodox (الروم الأرثوذكس · Hellenic & Antiochian)',
    communion: 'Eastern Orthodox · Aegean/Cilician & Patriarchate of Antioch',
    color: '#c27803',
    confidence: 100,
    regions: 'Lesbos & Aegean (Samos/Patmos/Rhodes) · Mersin (Cilicia) · Cyprus · Homs, Tartus, Aleppo & Hatay → Beirut & Montreal (HCGM)',
    familySurnames: 'Daimsis (أنطوان دمسيس, Mosca, Stephanos, Frazia) · Kyriakos (فيكتوريا كيرياكوس) · Ballan (جميلة بلان, Homs)',
    matchSurnames: 'Yazigi · Bachour · Jabbour · Wakim · Michaelides · Serghiou · Minadakis · Margiolos',
    dnaSignal: 'Maritime Eastern Med — 4.9% Cypriot (unbroken 127.8 Mb Chr 10), 3.9% Balkan, 1.1% Italian/Maltese + Homs/Aleppo/Tartus.'
  },
  {
    code: 'RITE 04',
    tradition: 'Irish Roman Catholic',
    communion: 'Latin Rite · Roman Catholic Parish Network (Clogher / Armagh)',
    color: '#0047ab',
    confidence: 99,
    regions: 'Castleblayney & Ballybay (Co. Monaghan) · Cavan · Louth → Essex',
    familySurnames: 'McCabe (Thomas McCabe)',
    matchSurnames: 'Duggan · McGinn · Dolan · O\'Shea · McCaffrey · Meegan · McGuiness · Walsh',
    dnaSignal: 'Maternal Ulster/Border Irish (24.3% Irish) — verified in St. Mary\'s RC Castleblayney & Monaghan Cathedral registers.'
  },
  {
    code: 'RITE 05',
    tradition: 'English Anglican (Church of England)',
    communion: 'Protestant · East London to Lincolnshire & Essex Parishes',
    color: '#116a46',
    confidence: 92,
    regions: 'Hackney & Shoreditch (East London) → Sleaford (Lincolnshire) → Great Dunmow & Braintree (Essex)',
    familySurnames: 'Reid (James William Reid) · Poole (Louisa Annie Poole) · Joan D. Reid',
    matchSurnames: 'Willis · Hoskins · Chapman ·Julie & Kirsty S',
    dnaSignal: 'Maternal British (33.4% British/English) — Greater London, Lincolnshire & Essex + unbroken maternal Haplogroup H.'
  }
];

const URLS = {
  GRO_ORDER: 'https://www.gro.gov.uk/gro/content/certificates/',
  DGCS_LEBANON: 'https://dgcs.gov.lb/',
  BAALBEK_HREIZ: 'https://www.3ayli.com/%D9%84%D8%A8%D9%86%D8%A7%D9%86/%D8%A7%D9%84%D8%A8%D9%82%D8%A7%D8%B9/%D8%A8%D8%B9%D9%84%D8%A8%D9%83/%D8%A7%D9%84%D8%A8%D8%B1%D8%A7%D9%86%D9%8A%D8%A9-%D8%AD%D9%8A-%D8%A7%D9%84%D9%85%D8%B3%D9%8A%D8%AD%D9%8A%D9%8A%D9%86/%D8%AD%D8%B1%D9%8A%D8%B2',
  BAALBEK_DAIMSIS: 'https://www.3ayli.com/%D9%84%D8%A8%D9%86%D8%A7%D9%86/%D8%A7%D9%84%D8%A8%D9%82%D8%A7%D8%B9/%D8%A8%D8%B9%D9%84%D8%A8%D9%83/%D8%A7%D9%84%D8%A8%D8%B1%D8%A7%D9%86%D9%8A%D8%A9-%D8%AD%D9%8A-%D8%A7%D9%84%D9%85%D8%B3%D9%8A%D8%AD%D9%8A%D9%8A%D9%86/%D8%AF%D9%85%D8%B3%D9%8A%D8%B3',
  ZAHLE_HREIZ: 'https://www.3ayli.com/%D9%84%D8%A8%D9%86%D8%A7%D9%86/%D8%A7%D9%84%D8%A8%D9%82%D8%A7%D8%B9/%D8%B2%D8%AD%D9%84%D8%A9/%D9%85%D8%A7%D8%B1-%D9%85%D8%AE%D8%A7%D9%8A%D9%84/%D8%AD%D8%B1%D9%8A%D8%B2',
  LUBANAN_BAALBEK: 'https://lub-anan.com/%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D9%81%D8%B8%D8%A7%D8%AA/%D8%A7%D9%84%D8%A8%D9%82%D8%A7%D8%B9/%D8%A8%D8%B9%D9%84%D8%A8%D9%83/%D8%A7%D9%84%D8%A8%D8%B1%D8%A7%D9%86%D9%8A%D8%A9-%D8%AD%D9%8A-%D8%A7%D9%84%D9%85%D8%B3%D9%8A%D8%AD%D9%8A%D9%8A%D9%86/%D8%A7%D9%84%D8%B9%D8%A7%D8%A6%D9%84%D8%A7%D8%AA/',
  LUBANAN_DEIR: 'https://lub-anan.com/%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D9%81%D8%B8%D8%A7%D8%AA/%D8%A7%D9%84%D8%A8%D9%82%D8%A7%D8%B9/%D8%A8%D8%B9%D9%84%D8%A8%D9%83/%D8%AF%D9%8A%D8%B1-%D8%A7%D9%84%D8%A7%D8%AD%D9%85%D8%B1/%D8%A7%D9%84%D8%B9%D8%A7%D8%A6%D9%84%D8%A7%D8%AA/',
  HCGM_MONTREAL: 'https://hcgm.org/frc-update/',
  BANQ_QUEBEC: 'https://numerique.banq.qc.ca/',
  UOTTAWA_DAIMSIS: 'https://www.uottawa.ca/faculty-law/common-law/faculty/daimsis-anthony',
  NATIONAL_ARCHIVES_IE: 'https://www.census.nationalarchives.ie/'
};

export const ARCHIVAL_RECORDS = [
  { nodeId: 'gg_louisa_poole', source: 'GRO / FreeBMD', event: 'Great-GM Birth', date: '14 Aug 1897', names: 'Louisa Annie Poole', district: 'Hackney, London', ref: '1b / 496', conf: 99.9, url: 'https://www.freebmd.org.uk/cgi/search.pl?type=Births&surname=Poole&given=Louisa+Annie&start=1897&sq=3&end=1897&eq=3', urlLabel: 'FREEBMD SCAN ↗', altUrl: URLS.GRO_ORDER, altLabel: 'ORDER GRO PDF ↗' },
  { nodeId: 'gg_james_reid', source: 'GRO / FreeBMD', event: 'Great-GF Birth', date: 'Dec 1901', names: 'James William Reid', district: 'Shoreditch, London', ref: '1c / 61', conf: 96, url: 'https://www.freebmd.org.uk/cgi/search.pl?type=Births&surname=Reid&given=James+William&start=1901&sq=4&end=1901&eq=4', urlLabel: 'FREEBMD SCAN ↗', altUrl: URLS.GRO_ORDER, altLabel: 'ORDER GRO PDF ↗' },
  { nodeId: 'gg_james_reid', alsoNodes: ['gg_louisa_poole'], source: 'GRO / FreeBMD', event: 'Great-GP Marriage', date: 'Mar 1920', names: 'James W. Reid × Louisa A. Poole', district: 'Shoreditch, London', ref: '1c / 178', conf: 100, url: 'https://www.freebmd.org.uk/cgi/search.pl?type=Marriages&surname=Reid&given=James&s_surname=Poole&start=1920&sq=1&end=1920&eq=1', urlLabel: 'FREEBMD SCAN ↗', altUrl: URLS.GRO_ORDER, altLabel: 'ORDER GRO PDF ↗' },
  { nodeId: 'gu_julie', alsoNodes: ['gu_chap', 'gg_james_reid', 'gg_louisa_poole'], source: 'GRO / FreeBMD', event: '10 Children Trail', date: '1922–1942', names: 'Jean (Shoreditch) · Angus, Joyce, Mary, Winifred (Sleaford) · John, Jessie, Joan, Anthony, Violet (Dunmow)', district: 'Shoreditch → Sleaford → Dunmow', ref: 'Multiple GRO', conf: 98, url: 'https://www.freebmd.org.uk/cgi/search.pl?type=Births&surname=Reid&s_surname=Poole&start=1920&sq=1&end=1945&eq=4', urlLabel: 'ALL 10 BIRTHS ↗' },
  { nodeId: 'mgm', source: 'GRO / FreeBMD', event: 'Grandmother Birth', date: 'Dec 1936', names: 'Joan D. Reid (mother: Poole)', district: 'Dunmow, Essex', ref: '4a / 1296', conf: 100, url: 'https://www.freebmd.org.uk/cgi/search.pl?type=Births&surname=Reid&given=Joan&s_surname=Poole&start=1936&sq=4&end=1936&eq=4', urlLabel: 'FREEBMD SCAN ↗', altUrl: URLS.GRO_ORDER, altLabel: 'ORDER GRO PDF ↗' },
  { nodeId: 'gu_julie', source: 'GRO / FreeBMD', event: 'Sister Marriage', date: 'Mar 1951', names: 'Joyce E. Reid × Willis', district: 'Dunmow, Essex', ref: '4a / 1398', conf: 99, url: 'https://www.freebmd.org.uk/cgi/search.pl?type=Marriages&surname=Reid&given=Joyce&s_surname=Willis&start=1951&sq=1&end=1951&eq=1', urlLabel: 'FREEBMD SCAN ↗' },
  { nodeId: 'mgf', alsoNodes: ['mgm'], source: 'GRO / FreeBMD', event: 'Grandparents Marriage (1st)', date: 'Jun 1957', names: 'Thomas McCabe × Joan D. Reid (null; prior marriage)', district: 'Dunmow, Essex', ref: '4a / 1112', conf: 100, url: 'https://www.freebmd.org.uk/cgi/search.pl?type=Marriages&surname=McCabe&given=Thomas&s_surname=Reid&start=1957&sq=2&end=1957&eq=2', urlLabel: 'FREEBMD SCAN ↗', altUrl: URLS.GRO_ORDER, altLabel: 'ORDER GRO PDF ↗' },
  { nodeId: 'gg_james_reid', source: 'GRO / FreeBMD', event: 'Great-GF Death', date: 'Jun 1961', names: 'James W. Reid (age 59 · alt Dunmow Dec 1951 4a/543)', district: 'Bethnal Green, London', ref: '5c / 142', conf: 92, url: 'https://www.freebmd.org.uk/cgi/search.pl?type=Deaths&surname=Reid&given=James&start=1961&sq=2&end=1961&eq=2', urlLabel: 'FREEBMD SCAN ↗', altUrl: URLS.GRO_ORDER, altLabel: 'ORDER GRO PDF ↗' },
  { nodeId: 'gg_louisa_poole', source: 'GRO / FreeBMD', event: 'Great-GM Death', date: 'Dec 1972', names: 'Louisa Annie Reid (DoB 14 Aug 1897)', district: 'Braintree, Essex', ref: '4a / 1123', conf: 99.9, url: 'https://www.freebmd.org.uk/cgi/search.pl?type=Deaths&surname=Reid&given=Louisa+Annie&start=1972&sq=4&end=1972&eq=4', urlLabel: 'FREEBMD SCAN ↗', altUrl: URLS.GRO_ORDER, altLabel: 'ORDER GRO PDF ↗' },
  { nodeId: 'mgf', alsoNodes: ['mgm'], source: 'GRO / FreeBMD', event: 'Grandparents Marriage (2nd)', date: 'Dec 1973', names: 'Thomas McCabe × Joan D. Reid', district: 'Barking, Essex', ref: '5A / 94', conf: 100, url: 'https://www.freebmd.org.uk/cgi/search.pl?type=Marriages&surname=McCabe&given=Thomas&s_surname=Reid&start=1973&sq=4&end=1973&eq=4', urlLabel: 'FREEBMD SCAN ↗', altUrl: URLS.GRO_ORDER, altLabel: 'ORDER GRO PDF ↗' },
  { nodeId: 'mom', source: 'GRO / FreeBMD', event: 'Mother Birth Index', date: 'McCabe × Reid', names: 'Caroline McCabe (mother: Reid)', district: 'England & Wales Birth Index', ref: 'FreeBMD / GRO', conf: 100, url: 'https://www.freebmd.org.uk/cgi/search.pl?type=Births&surname=McCabe&given=Caroline&s_surname=Reid&start=1955&sq=1&end=1980&eq=4', urlLabel: 'FREEBMD BIRTH ↗', altUrl: URLS.GRO_ORDER, altLabel: 'ORDER GRO CERT ↗' },
  { nodeId: 'you', alsoNodes: ['melissa', 'dad', 'mom'], source: 'GRO / FreeBMD', event: 'UK Birth & Marriage Index', date: 'Hariz × McCabe', names: 'Andrew Hariz & Melissa Hariz (mother: McCabe) · Toufic Hariz × Caroline McCabe', district: 'England & Wales Civil Index', ref: 'FreeBMD / GRO', conf: 100, url: 'https://www.freebmd.org.uk/cgi/search.pl?type=Births&surname=Hariz&s_surname=McCabe&start=1980&sq=1&end=2008&eq=4', urlLabel: 'FREEBMD BIRTHS ↗', altUrl: 'https://www.freebmd.org.uk/cgi/search.pl?type=Marriages&surname=Hariz&s_surname=McCabe&start=1975&sq=1&end=2008&eq=4', altLabel: 'PARENTS MARRIAGE ↗' },
  { nodeId: 'mgf', source: 'IrishGenealogy.ie', event: 'Thomas McCabe Birth (~1910 Top)', date: '15 Jan 1908', names: 'Thomas McCabe (Thomas McCabe, Farmer × Mary Healy)', district: 'Cornacarrow, Castleblayney, Monaghan', ref: 'cibi-535670', conf: 80, url: 'https://www.irishgenealogy.ie/view/?record_id=cibi-535670', urlLabel: 'IRISH BIRTH PDF ↗' },
  { nodeId: 'mgf', source: 'IrishGenealogy.ie', event: 'Castleblayney 1st Marriage Leads', date: 'Apr / Jun 1928', names: 'Thomas McCabe × Mary McKenna (Apr 1928) · × Bridget Conlan (Jun 1928)', district: 'Castleblayney, Monaghan', ref: 'cima-1466574 / 591', conf: 65, url: 'https://www.irishgenealogy.ie/view/?record_id=cima-1466574', urlLabel: '1928 CERT #1 ↗', altUrl: 'https://www.irishgenealogy.ie/view/?record_id=cima-1458591', altLabel: '1928 CERT #2 ↗' },
  { nodeId: 'mgf', alsoNodes: ['scott'], source: 'GRO / FreeBMD', event: 'Thomas McCabe Death (~1910 Leads)', date: '1979 / 1988', names: 'Thomas McCabe (DoB 31 Jan 1911, Lewisham 14/541) · Thomas Austen McCabe (DoB 08 Oct 1913, Barrow-in-Furness 1/91)', district: 'Lewisham / Barrow-in-Furness', ref: '14/541 · 1/91', conf: 65, url: 'https://www.freebmd.org.uk/cgi/search.pl?type=Deaths&surname=McCabe&given=Thomas&start=1979&sq=3&end=1979&eq=3', urlLabel: '1979 LEWISHAM ↗', altUrl: 'https://www.freebmd.org.uk/cgi/search.pl?type=Deaths&surname=McCabe&given=Thomas+Austen&start=1988&sq=1&end=1988&eq=4', altLabel: '1988 AUSTEN ↗' },
  { nodeId: 'mgf', source: 'IrishGenealogy.ie', event: 'Thomas McCabe Birth (Alt)', date: '04 Apr 1917', names: 'Thomas McCabe (Thomas McCabe × Bridget McNally)', district: 'Aghnafarcan, Castleblayney, Monaghan', ref: 'cibi-1625265', conf: 50, url: 'https://www.irishgenealogy.ie/view/?record_id=cibi-1625265', urlLabel: 'IRISH BIRTH PDF ↗' },
  { nodeId: 'mgf', source: 'IrishGenealogy.ie', event: 'Thomas McCabe Birth (Alt)', date: '09 Apr 1924', names: 'Thomas Joseph McCabe (Bernard McCabe × Bridget Daley)', district: 'Tossy, Castleblayney, Monaghan', ref: 'cibi-1998153', conf: 35, url: 'https://www.irishgenealogy.ie/view/?record_id=cibi-1998153', urlLabel: 'IRISH BIRTH PDF ↗' },
  { nodeId: 'gg_mccabe', alsoNodes: ['g2_mccabe'], source: 'IrishGenealogy.ie', event: 'McCabe × McGinn RC', date: '18 Aug 1904', names: 'Patrick McGinn × Elizabeth McCabe (father: Henry McCabe)', district: 'Castleblayney, Monaghan', ref: 'cima-2071557', conf: 85, url: 'https://www.irishgenealogy.ie/view/?record_id=cima-2071557', urlLabel: 'IRISH MARR PDF ↗' },
  { nodeId: 'hgu_will', alsoNodes: ['william'], source: 'IrishGenealogy.ie', event: 'McCabe × Dougan RC', date: '04 Mar 1919', names: 'Peter Dougan × Mary McCabe (father: John McCabe)', district: 'Belfast', ref: 'cima-1830687', conf: 75, url: 'https://www.irishgenealogy.ie/view/?record_id=cima-1830687', urlLabel: 'IRISH MARR PDF ↗' },
  { nodeId: 'gg_mccabe', alsoNodes: ['william'], source: 'IrishGenealogy.ie', event: 'McCabe × Dolan RC', date: '1924 (Cluster)', names: 'Hugh William Dolan × Mary Josephine McCabe (father: Thomas McCabe · 9 of 10 in Cavan–Monaghan)', district: 'Monaghan Cathedral', ref: 'cima-1261257', conf: 90, url: 'https://www.irishgenealogy.ie/view/?record_id=cima-1261257', urlLabel: 'IRISH MARR PDF ↗' },
  { nodeId: 'dad', alsoNodes: ['patrick', 'pgf', 'pgm', 'cynthia_daniel'], source: 'Lebanese Nofous (3ayli)', event: 'Father & Uncle Civil Roll', date: 'Baalbek Roll', names: 'Toufic Hariz & Patrick Hariz (Fredy Hariz × Mosca Daimsis) + Cynthia & Daniel', district: 'Al-Barraniyeh (Christian Qtr), Baalbek', ref: 'البرانية / بعلبك', conf: 100, url: URLS.BAALBEK_HREIZ, urlLabel: '3AYLI NOFOUS ↗', altUrl: URLS.DGCS_LEBANON, altLabel: 'BIRTH EXTRACT (إخراج قيد) ↗' },
  { nodeId: 'gg_antoine', alsoNodes: ['gg_victoria', 'pgm'], source: 'Lebanese Nofous (3ayli)', event: 'Daimsis × Kyriakos Roll', date: 'Baalbek Roll', names: 'Mosca Daimsis (Father: Antoine Daimsis × Mother: Victoria Kyriakos)', district: 'Al-Barraniyeh (Christian Qtr), Baalbek', ref: 'دمسيس / كيرياكوس', conf: 100, url: URLS.BAALBEK_DAIMSIS, urlLabel: '3AYLI NOFOUS ↗', altUrl: URLS.LUBANAN_BAALBEK, altLabel: 'MOI VOTER ROLL ↗' },
  { nodeId: 'gg_toufic_sr', alsoNodes: ['gg_lucille', 'pgf', 'gu_carine'], source: 'Lebanese Nofous (3ayli)', event: 'Hreiz × Arbid Civil Roll', date: 'Baalbek Roll', names: 'Fredy Hariz & Joyce Hariz (Toufic Iskandar Hreiz × Lucille/Lucia Fouad Arbid)', district: 'Al-Barraniyeh (Christian Qtr), Baalbek', ref: 'حريز / عربيد', conf: 100, url: URLS.BAALBEK_HREIZ, urlLabel: '3AYLI NOFOUS ↗', altUrl: URLS.LUBANAN_BAALBEK, altLabel: 'MOI VOTER ROLL ↗' },
  { nodeId: 'gg_antoinette', alsoNodes: ['g2_iskandar', 'g2_ballan'], source: 'Lebanese Nofous (3ayli)', event: 'Zahlé ↔ Baalbek Bridge', date: 'Zahlé Roll', names: 'Antoinette Hreiz (Father: Iskandar Hreiz × Mother: Jamileh Ballan of Homs)', district: 'Mar Mikhael, Zahlé (Beqaa)', ref: 'زحلة / مار مخايل', conf: 100, url: URLS.ZAHLE_HREIZ, urlLabel: 'ZAHLÉ NOFOUS ↗' },
  { nodeId: 'g2_fakhry', alsoNodes: ['g2_fouad', 'gg_lucille'], source: 'Lub-anan Official Roll', event: 'Arbid × Fakhry (2nd GGP)', date: 'Voter Roll', names: 'Fouad Arbid × Wadi3a Fakhry (266 Fakhry/El-Fakhry voters in Deir el-Ahmar)', district: 'Deir el-Ahmar / Bsharri / Baalbek', ref: 'عربيد / فخري', conf: 100, url: URLS.LUBANAN_DEIR, urlLabel: 'DEIR EL-AHMAR ROLL ↗' },
  { nodeId: 'gu_stephanos', alsoNodes: ['gu_frazia', 'anthony_daimsis', 'g2_stefanos'], source: 'HCGM / BAnQ Quebec', event: 'Montreal Daimsis Siblings', date: '1970s–2000s', names: 'Stephanos A. Daimsis & Frazia Daimsis (Ευφρασία) + Prof. Anthony R. Daimsis', district: 'Hellenic Community of Greater Montreal, QC', ref: 'HCGM / uOttawa', conf: 100, url: URLS.HCGM_MONTREAL, urlLabel: 'HCGM RECORD ↗', altUrl: URLS.UOTTAWA_DAIMSIS, altLabel: 'UOTTAWA PROFILE ↗' }
];

export const FAMILY_TREES = {
  '2025': {
    label: '2025 Tree (v2.1 · 47 Named & Archival Nodes)',
    computed: '2025-04-24',
    width: 2600,
    height: 615,
    nodes: [
      { id: 'david', row: 0, x: 115, y: 535, name: 'David Hoskins', rel: '346 cM · X-DNA', branch: 'maternal', up: 2, down: 2, named: true, url: 'https://you.23andme.com/profile/e3bfa5329eb8b1b8/', note: '4.65% / 346 cM (19 segs) + 56.6 cM X-DNA · mtDNA H · Lists Reid, Poole, Essex' },
      { id: 'kirsty', row: 0, x: 295, y: 535, name: 'Kirsty S', rel: '303 cM · 2nd Cousin', branch: 'maternal', up: 3, down: 3, named: true, url: 'https://you.23andme.com/profile/97ca829736ccf4fc/', note: '4.07% / 303 cM (13 segs) + 65.3 cM X-DNA · mtDNA H · Daughter of Julie S · Lists Reid, Poole, Lincolnshire, Essex' },
      { id: 'jchap', row: 0, x: 470, y: 535, name: 'J Chapman', rel: '2.71% · 2nd Cousin', branch: 'maternal', up: 3, down: 3, named: true, url: 'https://you.23andme.com/profile/95cb2bb1ffa07d83/', note: '2.71% (11 segs) · Reid/Poole cluster · Shares 4.34% with Julie S & 4.56% with David Hoskins' },
      { id: 'you', row: 0, x: 945, y: 535, name: 'Andrew Hariz', rel: 'Self', branch: 'self', up: 0, down: 0, named: true, url: 'https://you.23andme.com/profile/85ddbf5a2ba625ae/', note: 'Anchor profile · 57.7% European · 42.3% WANA · Haplogroups H / J-L26' },
      { id: 'melissa', row: 0, x: 1135, y: 535, name: 'Melissa Hariz', rel: 'Full Sister', branch: 'self', up: 1, down: 1, named: true, note: 'Full sister · Child of Caroline McCabe & Toufic Hariz · Shares maternal Haplogroup H and all Isles & Levant/Aegean lineages' },
      { id: 'cynthia_daniel', row: 0, x: 1475, y: 535, name: 'Cynthia & Daniel Hariz', rel: 'Baalbek Nofous · Khawam', branch: 'paternal', up: 2, down: 1, named: true, note: 'Registered in Al-Barraniyeh (Christian Quarter), Baalbek as سينتيا حريز & دانيال حريز (Father: Fredy Hariz, Mother: Claude Khawam / كلود خوام — Melkite Greek Catholic family)' },
      { id: 'anthony_daimsis', row: 0, x: 1820, y: 535, name: 'Prof. Anthony R. Daimsis (?)', rel: 'Ottawa · Daimsis Kin', branch: 'paternal', up: 3, down: 2, named: true, note: 'University of Ottawa Law Professor (educated Ottawa/Montreal; lectured at USEK Beirut 2019) · Carries grandfather Antoine/Antonios Daimsis\'s name within the Montreal/Ottawa Daimsis branch (90%)' },
      { id: 'yara', row: 0, x: 2450, y: 535, name: 'Yara Succar', rel: '52 cM · 3rd Cousin', branch: 'paternal', up: 4, down: 4, named: true, url: 'https://you.23andme.com/profile/166663b1ae994d05/', note: '0.70% / 52 cM (4 segs) · 100% WANA · Bsharri/Qadisha Maronite cluster (1C Charbel Habchy; Kayrouz / Silvia Haddad Abed — linked via Wadi3a Fakhry)' },

      { id: 'half_uncle_m', row: 1, x: 115, y: 418, name: 'Reid Sibling (Essex)', rel: 'Reid × Poole Line', branch: 'maternal', up: 3, down: 1, named: false, note: 'Essex Reid/Poole link to David Hoskins (shares 50.5 cM X-DNA & mtDNA H)' },
      { id: 'julie', row: 1, x: 295, y: 418, name: 'Julie S', rel: '542 cM · 1C1R', branch: 'maternal', up: 3, down: 2, named: true, url: 'https://you.23andme.com/profile/839d7126e751b613/', note: '7.29% / 542 cM (19 segs, longest 94.4 cM) + 66.0 cM X-DNA · mtDNA H · Lists Reid, Walsh, Brennan, Moore' },
      { id: 'c1r_chap', row: 1, x: 470, y: 418, name: '1st Cousin 1R', rel: 'Reid × Poole Line', branch: 'maternal', up: 3, down: 2, named: false, note: 'Parent of J Chapman (Reid × Poole Essex branch)' },
      { id: 'mom', row: 1, x: 745, y: 418, name: 'Caroline McCabe', rel: 'Mother · mtDNA H', branch: 'maternal', up: 1, down: 0, named: true, note: 'Maternal lineage · Daughter of Thomas McCabe & Joan D. Reid · Haplogroup H · 51.4% British & Irish' },
      { id: 'william', row: 1, x: 945, y: 418, name: 'William Duggan', rel: '227 cM · Half 1C1R', branch: 'maternal', up: 3, down: 2, named: true, url: 'https://you.23andme.com/profile/b7a2e382227462c6/', note: '3.04% / 227 cM (9 segs) · 100% Irish GP · Lists McCabe, Duggan, O\'Shea, Dolan · Castleblayney/Monaghan/Cavan cluster with McGinn & Broderick' },
      { id: 'scott', row: 1, x: 1120, y: 418, name: 'Scott Austin', rel: '53 cM · Chr 9 McCabe', branch: 'maternal', up: 4, down: 3, named: true, url: 'https://you.23andme.com/profile/1823a6f39e751fc9/', note: '0.71% / 53 cM (52.74 cM on Maternal Irish Chr 9) · Confirmed McCabe branch via William P. Byrne (14 cM, lists McCabe)' },
      { id: 'dad', row: 1, x: 1300, y: 418, name: 'Toufic Hariz', rel: 'Father · Baalbek Nofous', branch: 'paternal', up: 1, down: 0, named: true, note: 'CONFIRMED (100%): Registered in Al-Barraniyeh (Christian Quarter), Baalbek as توفيق حريز (son of Fredy Hariz & Mosca Daimsis) · Y-DNA J-L26 · 48.6% Levant/Cyprus/Balkan · (Note: Lebanon does not put scanned birth certificates online; view his live Baalbek Nofous roll on 3ayli.com below or request an official birth extract / إخراج قيد فردي via DGCS Lebanon under Baalbek — Al-Barraniyeh).' },
      { id: 'patrick', row: 1, x: 1475, y: 418, name: 'Patrick Hariz', rel: 'Paternal Uncle', branch: 'paternal', up: 2, down: 1, named: true, note: 'CONFIRMED (100%): Registered in Al-Barraniyeh (Christian Quarter), Baalbek as باتريك حريز (son of Fredy Hariz & Mosca Daimsis · full brother of Toufic Hariz)' },
      { id: 'carine', row: 1, x: 1655, y: 418, name: 'Carine Wiersma', rel: '326 cM · 1C1R', branch: 'paternal', up: 3, down: 2, named: true, url: 'https://you.23andme.com/profile/4c13138acdf90192/', note: '4.37% / 326 cM (7 segs, longest 115.6 cM on Chr 9) · 100% WANA · Baalbek/Zahlé/Beirut cluster (88% candidate mother: Joyce Hariz)' },
      { id: 'rg', row: 1, x: 1835, y: 418, name: 'R G', rel: '0.68% · Beirut', branch: 'paternal', up: 4, down: 3, named: true, url: 'https://you.23andme.com/profile/78e3dceb00f65a56/', note: '0.68% (2 segs) · All 4 GP born in Beirut · Shares 2.02% with Carine & 4.36% with Ziad Haddad' },
      { id: 'ziad', row: 1, x: 2005, y: 418, name: 'Ziad Haddad', rel: '0.97% · Baalbek', branch: 'paternal', up: 4, down: 3, named: true, url: 'https://you.23andme.com/profile/dffceddd78c5907e/', note: '0.97% (2 segs) · Maternal GM born in Baalbek, Beqaa · Shares 4.36% with RG & 1.13% with Carine' },
      { id: 'silvia', row: 1, x: 2360, y: 418, name: 'Silvia Haddad Abed', rel: '99 cM · Mexico', branch: 'paternal', up: 4, down: 3, named: true, note: '1.32% / 99 cM (5 segs) · Beirut/Bsharri → Mexico diaspora · Aunt of Charles H (52 cM) · Shared with Yara Succar & Kayrouz (via Wadi3a Fakhry)' },

      { id: 'gu_julie', row: 2, x: 260, y: 298, name: 'Sleaford Siblings', rel: '1928–31 · Lincs', branch: 'maternal', up: 3, down: 1, named: false, note: 'Angus (1928), Joyce E (1929, m. Willis 1951 Dunmow), Mary E (1930), Winifred C (1931) — born Sleaford, Lincs (matches Kirsty S\'s Lincolnshire GM)' },
      { id: 'gu_chap', row: 2, x: 470, y: 298, name: 'Dunmow Siblings', rel: '1922–42 · Essex', branch: 'maternal', up: 3, down: 1, named: false, note: 'Jean F (1922 Shoreditch), John W (1933), Jessie (1934), Anthony (1938), Violet L (1942 Dunmow)' },
      { id: 'mgm', row: 2, x: 665, y: 298, name: 'Joan D. Reid', rel: 'b. Dec 1936 Dunmow', branch: 'maternal', up: 2, down: 0, named: true, deceased: true, note: 'Born Dec 1936, Dunmow, Essex (GRO 4a/1296, mother: Poole) · Married Thomas McCabe Jun 1957 (Dunmow, null) & Dec 1973 (Barking 5A/94)' },
      { id: 'mgf', row: 2, x: 845, y: 298, name: 'Thomas McCabe', rel: 'b. ~1910 Castleblayney', branch: 'maternal', up: 2, down: 0, named: true, deceased: true, note: 'Irish Roman Catholic · Born ~1910 around Castleblayney, Co. Monaghan — top Castleblayney birth match (80%): 15 Jan 1908 Cornacarrow (Thomas McCabe, Farmer × Mary Healy, cibi-535670); top UK ~1910 death leads: Sep 1979 Lewisham (DoB 31 Jan 1911) & 1988 Barrow-in-Furness (Thomas Austen McCabe, DoB 08 Oct 1913) · Married Joan D. Reid Jun 1957 (Dunmow 4a/1112, null) & Dec 1973 (Barking 5A/94).' },
      { id: 'hgu_will', row: 2, x: 1025, y: 298, name: 'McCabe Sibling', rel: 'Ireland · 98%', branch: 'maternal', up: 3, down: 1, named: false, note: 'Sibling / half-sibling of Thomas McCabe · Ancestor of William Duggan (227 cM, lists McCabe, Duggan, O\'Shea, Dolan)' },
      { id: 'pgf', row: 2, x: 1215, y: 298, name: 'Fredy Hariz', rel: 'فردي حريز · Baalbek', branch: 'paternal', up: 2, down: 0, named: true, deceased: true, note: 'CONFIRMED (100%): فردي توفيق حريز · Registered in Al-Barraniyeh (Christian Quarter), Baalbek · Son of Toufic Iskandar Hreiz & Lucille Fouad Arbid · Melkite Greek Catholic / Maronite Beqaa lineage (Y-DNA J-L26)' },
      { id: 'gu_carine', row: 2, x: 1410, y: 298, name: 'Joyce Hariz', rel: 'جويس حريز · Great-Aunt', branch: 'paternal', up: 3, down: 1, named: true, note: 'CONFIRMED (100%): Registered in Al-Barraniyeh, Baalbek as جويس حريز (daughter of Toufic Iskandar Hreiz & Lucille/Lucia Fouad Arbid · full sister of Fredy Hariz) · Prime 88% candidate mother of Carine Wiersma (326 cM)' },
      { id: 'pgm', row: 2, x: 1615, y: 298, name: 'Mosca Daimsis', rel: 'موسكا دمسيس · Μόσχα', branch: 'paternal', up: 2, down: 0, named: true, note: 'CONFIRMED (100%): Greek Orthodox (Μόσχα) · Daughter of Antoine Daimsis & Victoria Kyriakos per Baalbek Nofous · Sister of Stephanos A. & Frazia Daimsis · Lesbos / Mersin (Cilicia) / Syria · Chr10 127.8 Mb Cypriot + 3.9% Balkan' },
      { id: 'gu_stephanos', row: 2, x: 1820, y: 298, name: 'Stephanos A. Daimsis', rel: 'Brother · Montreal HCGM', branch: 'paternal', up: 3, down: 1, named: true, note: 'CONFIRMED (100%): Mosca\'s brother Stephanos Antonios/Antoine Daimsis · Documented in 1970s Quebec Gazette, 2940850 Canada Inc., & Hellenic Community of Greater Montreal (HCGM)' },
      { id: 'gu_frazia', row: 2, x: 2020, y: 298, name: 'Frazia Daimsis', rel: 'Ευφρασία · Sister · HCGM', branch: 'paternal', up: 3, down: 1, named: true, note: 'CONFIRMED (100%): Mosca\'s sister Frazia Daimsis (Greek Ευφρασία / Euphrasia — classic Aegean/Asia Minor name) · Documented in Hellenic Community of Greater Montreal (HCGM)' },
      { id: 'h1c2r_rg', row: 2, x: 2230, y: 298, name: 'Baalbek & Zahlé Hreiz', rel: 'Beqaa · Beirut', branch: 'paternal', up: 4, down: 2, named: false, note: 'Connects Al-Barraniyeh/Al-Barbara (Baalbek) & Mar Mikhael/Haouch El-Oumara (Zahlé, 105 Hreiz voters) with RG (Beirut), Ziad Haddad (Baalbek) & Chloe Waked (56 cM)' },
      { id: 'bsharri_link', row: 2, x: 2450, y: 298, name: 'Fakhry · Bsharri Clans', rel: 'Kayrouz · Succar · Habchy', branch: 'paternal', up: 4, down: 2, named: false, note: 'Maronite cluster connected via 2nd Great-GM Wadi3a Fakhry (آل فخري of Deir el-Ahmar & Bsharri) to Kayrouz, Succar, Habchy & Haddad Abed' },

      { id: 'gg_james_reid', row: 3, x: 345, y: 178, name: 'James William Reid', rel: '1901–1961 · Shoreditch', branch: 'maternal', up: 3, down: 0, named: true, deceased: true, note: 'CONFIRMED (100%): Maternal Great-Grandfather · Born Dec 1901 Shoreditch (GRO 1c/61) · Married Louisa Annie Poole Mar 1920 Shoreditch (1c/178) · Died Jun 1961 Bethnal Green (5c/142, age 59; alt Dunmow Dec 1951 4a/543)' },
      { id: 'gg_louisa_poole', row: 3, x: 575, y: 178, name: 'Louisa Annie Poole', rel: '1897–1972 · Hackney', branch: 'maternal', up: 3, down: 0, named: true, deceased: true, note: 'CONFIRMED (100%): Maternal Great-Grandmother (source of unbroken mtDNA H) · Born 14 Aug 1897 Hackney (GRO 1b/496) · Died Dec 1972 Braintree, Essex (4a/1123)' },
      { id: 'gg_mccabe', row: 3, x: 845, y: 178, name: 'McCabe Great-GP', rel: 'Castleblayney, Monaghan', branch: 'maternal', up: 3, down: 0, named: false, note: 'Parents of Thomas McCabe · Castleblayney, Co. Monaghan (Irish Roman Catholic) · Shared ancestor of William Duggan, Scott Austin & McGinn cluster' },
      { id: 'gg_antoinette', row: 3, x: 1085, y: 178, name: 'Antoinette Iskandar Hreiz', rel: 'أنطوانيت حريز · Zahlé', branch: 'paternal', up: 4, down: 1, named: true, note: 'CONFIRMED (100% via Mar Mikhael, Zahlé Nofous): Registered in Mar Mikhael, Zahlé as أنطوانيت حريز (Father: اسكندر حريز / Iskandar Hreiz, Mother: جميلة بلان / Jamileh Ballan) — proving the Zahlé ↔ Baalbek bridge!' },
      { id: 'gg_toufic_sr', row: 3, x: 1320, y: 178, name: 'Toufic Iskandar Hreiz', rel: 'توفيق إسكندر حريز · Great-GF', branch: 'paternal', up: 3, down: 0, named: true, deceased: true, note: 'CONFIRMED (100%): Paternal Great-Grandfather (son of Iskandar Hreiz & Jameele Ballan; husband of Lucille Fouad Arbid; father of Fredy & Joyce Hariz) · Al-Barraniyeh, Baalbek & Zahlé Melkite/Christian Hreiz line' },
      { id: 'gg_lucille', row: 3, x: 1555, y: 178, name: 'Lucille Fouad Arbid', rel: 'لوسيل فؤاد عربيد · Great-GM', branch: 'paternal', up: 3, down: 0, named: true, deceased: true, note: 'CONFIRMED (100%): Paternal Great-Grandmother · Daughter of Fouad Arbid & Wadi3a Fakhry · Recorded in Al-Barraniyeh, Baalbek Nofous as لوسيا عربيد (Lucia/Lucille Arbid), mother of Fredy & Joyce Hariz' },
      { id: 'gg_antoine', row: 3, x: 1845, y: 178, name: 'Antoine Daimsis', rel: 'أنطوان دمسيس · Great-GF', branch: 'paternal', up: 3, down: 0, named: true, deceased: true, note: 'CONFIRMED (100% via Baalbek Nofous): Paternal Great-Grandfather (Antonios / Antoine Daimsis) · Husband of Victoria Kyriakos; father of Mosca, Stephanos A. & Frazia Daimsis · Hellenic Greek Orthodox (Lesbos / Aegean)' },
      { id: 'gg_victoria', row: 3, x: 2085, y: 178, name: 'Victoria Kyriakos', rel: 'فيكتوريا كيرياكوس · Great-GM', branch: 'paternal', up: 3, down: 0, named: true, deceased: true, note: 'CONFIRMED (100% via Baalbek Nofous): Paternal Great-Grandmother (Βικτωρία Κυριάκου / Victoria Kyriakos) · Greek Orthodox surname common to Mersin (Cilicia), Cyprus, Lesbos & Syria' },

      { id: 'g2_mccabe', row: 4, x: 845, y: 65, name: 'Castleblayney McCabe Clan', rel: '~1850–1895 · Monaghan', branch: 'maternal', up: 4, down: 0, named: false, note: 'Cavan–Monaghan–Louth Roman Catholic McCabe / McGinn / Duggan / Dolan parish network' },
      { id: 'g2_iskandar', row: 4, x: 1140, y: 65, name: 'Iskandar Hreiz', rel: 'إسكندر حريز · Zahlé/Baalbek', branch: 'paternal', up: 4, down: 0, named: true, deceased: true, note: 'CONFIRMED (100%): Paternal 2nd Great-Grandfather · Father of Toufic Iskandar Hreiz & Antoinette Iskandar Hreiz · Registered in Mar Mikhael, Zahlé & Baalbek Melkite/Christian Hreiz clan (Y-DNA J-L26)' },
      { id: 'g2_ballan', row: 4, x: 1345, y: 65, name: 'Jameele Ballan', rel: 'جميلة بلان · Homs, Syria', branch: 'paternal', up: 4, down: 0, named: true, deceased: true, note: 'CONFIRMED (100%): From Homs, Syria (Greek Orthodox / Melkite Ballan clan — explaining your Homs 23andMe region!) · Recorded in Mar Mikhael, Zahlé Nofous as wife of Iskandar Hreiz & mother of Antoinette (95% 2nd Great-GM; 5% Iskandar\'s mother per oral memory)' },
      { id: 'g2_fouad', row: 4, x: 1555, y: 65, name: 'Fouad Arbid', rel: 'فؤاد عربيد · 2nd Great-GF', branch: 'paternal', up: 4, down: 0, named: true, deceased: true, note: 'CONFIRMED (100%): Paternal 2nd Great-Grandfather · Father of Lucille Fouad Arbid; husband of Wadi3a Fakhry · Baalbek / Mount Lebanon Christian Arbid line' },
      { id: 'g2_fakhry', row: 4, x: 1765, y: 65, name: 'Wadi3a Fakhry', rel: 'وديعة فخري · Bsharri/Baalbek', branch: 'paternal', up: 4, down: 0, named: true, deceased: true, note: 'CONFIRMED (100%): Paternal 2nd Great-Grandmother · Mother of Lucille Fouad Arbid · آل فخري (Fakhry) is the premier Maronite clan of Deir el-Ahmar (266 voters) & Bsharri — solving your Qadisha Valley & Kayrouz/Succar/Habchy cluster!' },
      { id: 'g2_stefanos', row: 4, x: 2010, y: 65, name: 'Stefanos Daimsis (?)', rel: 'Στέφανος · 85% Naming', branch: 'paternal', up: 4, down: 0, named: true, deceased: true, note: 'PROBABLE 2nd Great-Grandfather (85%): Probable father of Antoine Daimsis under Greek Orthodox naming tradition (eldest son Stephanos A. Daimsis named after paternal grandfather) · Lesbos / Eastern Aegean' },
      { id: 'g2_kyriakos', row: 4, x: 2235, y: 65, name: 'Kyriakos (Mersin/Aegean)', rel: 'Κυριάκος · Cilicia / Syria', branch: 'paternal', up: 4, down: 0, named: false, note: 'Parents of Victoria Kyriakos · Mersin (Cilicia) / Cyprus / Aegean Greek & Syrian Antiochian Orthodox ancestors who evacuated to Beirut c. 1921–22' }
    ],
    edges: [
      ['you', 'mom'], ['you', 'dad'],
      ['melissa', 'mom'], ['melissa', 'dad'],
      ['mom', 'mgm'], ['mom', 'mgf'],
      ['dad', 'pgf'], ['dad', 'pgm'],
      ['patrick', 'pgf'], ['patrick', 'pgm'],
      ['cynthia_daniel', 'pgf'],
      ['mgm', 'gg_james_reid'], ['mgm', 'gg_louisa_poole'],
      ['mgf', 'gg_mccabe'], ['gg_mccabe', 'g2_mccabe'],
      ['pgf', 'gg_toufic_sr'], ['pgf', 'gg_lucille'],
      ['gu_carine', 'gg_toufic_sr'], ['gu_carine', 'gg_lucille'],
      ['pgm', 'gg_antoine'], ['pgm', 'gg_victoria'],
      ['gu_stephanos', 'gg_antoine'], ['gu_stephanos', 'gg_victoria'],
      ['gu_frazia', 'gg_antoine'], ['gu_frazia', 'gg_victoria'],
      ['anthony_daimsis', 'gu_stephanos'],
      ['gg_toufic_sr', 'g2_iskandar'], ['gg_toufic_sr', 'g2_ballan'],
      ['gg_antoinette', 'g2_iskandar'], ['gg_antoinette', 'g2_ballan'],
      ['gg_lucille', 'g2_fouad'], ['gg_lucille', 'g2_fakhry'],
      ['gg_antoine', 'g2_stefanos'], ['gg_victoria', 'g2_kyriakos'],
      ['gg_james_reid', 'half_uncle_m'], ['half_uncle_m', 'david'],
      ['gg_james_reid', 'gu_julie'], ['gg_louisa_poole', 'gu_julie'], ['gu_julie', 'julie'], ['julie', 'kirsty'],
      ['gg_james_reid', 'gu_chap'], ['gg_louisa_poole', 'gu_chap'], ['gu_chap', 'c1r_chap'], ['c1r_chap', 'jchap'],
      ['gg_mccabe', 'hgu_will'], ['hgu_will', 'william'], ['hgu_will', 'scott'],
      ['gu_carine', 'carine'],
      ['g2_iskandar', 'h1c2r_rg'], ['h1c2r_rg', 'rg'], ['h1c2r_rg', 'ziad'],
      ['g2_fakhry', 'bsharri_link'], ['bsharri_link', 'silvia'], ['bsharri_link', 'yara']
    ]
  },
  '2023': {
    label: '2023 Snapshot (v1.7.3)',
    computed: '2023-09-27',
    width: 2020,
    height: 610,
    nodes: [
      { id: 'you', row: 0, x: 880, y: 535, name: 'Andrew Hariz', rel: 'Self', branch: 'self', up: 0, down: 0, named: true, url: 'https://you.23andme.com/profile/85ddbf5a2ba625ae/', note: '2023 computed tree snapshot (v1.7.3)' },
      { id: 'melissa', row: 0, x: 1060, y: 535, name: 'Melissa Hariz', rel: 'Full Sister', branch: 'self', up: 1, down: 1, named: true, note: 'Full sister · Child of Caroline McCabe & Toufic Hariz' },
      { id: 'kirsty', row: 0, x: 130, y: 535, name: 'Kirsty S', rel: '2nd Cousin', branch: 'maternal', up: 3, down: 3, named: true, url: 'https://you.23andme.com/profile/97ca829736ccf4fc/', note: 'Daughter of Julie S (3 up, 3 down)' },
      { id: 'david', row: 0, x: 325, y: 535, name: 'David Hoskins', rel: '2nd Cousin (2023)', branch: 'maternal', up: 3, down: 3, named: true, url: 'https://you.23andme.com/profile/e3bfa5329eb8b1b8/', note: 'Refined to Half 1st Cousin in 2025' },
      { id: 'jchap', row: 0, x: 520, y: 535, name: 'J Chapman', rel: '2nd Cousin', branch: 'maternal', up: 3, down: 3, named: true, url: 'https://you.23andme.com/profile/95cb2bb1ffa07d83/', note: 'Consistent across 2023 and 2025' },
      { id: 'yara', row: 0, x: 1900, y: 535, name: 'Yara Succar', rel: '3rd Cousin', branch: 'paternal', up: 4, down: 4, named: true, url: 'https://you.23andme.com/profile/166663b1ae994d05/', note: 'Present in 2023 snapshot · Paternal branch (4 up, 4 down)' },

      { id: 'julie', row: 1, x: 130, y: 418, name: 'Julie S', rel: '1st Cousin 1R', branch: 'maternal', up: 3, down: 2, named: true, url: 'https://you.23andme.com/profile/839d7126e751b613/', note: 'Parent of Kirsty S' },
      { id: 'c1r_david', row: 1, x: 325, y: 418, name: '1st Cousin 1R', rel: '1st Cousin 1R', branch: 'maternal', up: 3, down: 2, named: false, note: 'Inferred parent of David Hoskins in 2023' },
      { id: 'c1r_chap', row: 1, x: 520, y: 418, name: '1st Cousin 1R', rel: '1st Cousin 1R', branch: 'maternal', up: 3, down: 2, named: false, note: 'Inferred parent of J Chapman' },
      { id: 'mom', row: 1, x: 790, y: 418, name: 'Caroline McCabe', rel: 'Mother', branch: 'maternal', up: 1, down: 0, named: true, note: 'Maternal branch' },
      { id: 'dad', row: 1, x: 1130, y: 418, name: 'Toufic Hariz', rel: 'Father', branch: 'paternal', up: 1, down: 0, named: true, note: 'Paternal branch' },
      { id: 'william', row: 1, x: 1470, y: 418, name: 'William Duggan', rel: '2nd Cousin 1R', branch: 'maternal', up: 4, down: 3, named: true, url: 'https://you.23andme.com/profile/b7a2e382227462c6/', note: 'Maternal McCabe branch' },
      { id: 'carine', row: 1, x: 1690, y: 418, name: 'Carine Wiersma', rel: '1st Cousin 1R', branch: 'paternal', up: 3, down: 2, named: true, url: 'https://you.23andme.com/profile/4c13138acdf90192/', note: 'Paternal Hariz branch' },
      { id: 'c2r1_yara', row: 1, x: 1900, y: 418, name: '2nd Cousin 1R', rel: '2nd Cousin 1R', branch: 'paternal', up: 4, down: 3, named: false, note: 'Inferred parent of Yara Succar' },

      { id: 'gu_julie', row: 2, x: 130, y: 298, name: 'Great-Uncle / Aunt', rel: 'Great-Uncle / Aunt', branch: 'maternal', up: 3, down: 1, named: false, note: 'Parent of Julie S' },
      { id: 'gu_david', row: 2, x: 325, y: 298, name: 'Great-Uncle / Aunt', rel: 'Great-Uncle / Aunt', branch: 'maternal', up: 3, down: 1, named: false, note: 'Grandparent of David Hoskins (2023)' },
      { id: 'gu_chap', row: 2, x: 520, y: 298, name: 'Great-Uncle / Aunt', rel: 'Great-Uncle / Aunt', branch: 'maternal', up: 3, down: 1, named: false, note: 'Grandparent of J Chapman' },
      { id: 'mgm', row: 2, x: 710, y: 298, name: 'Joan Reid', rel: 'Maternal Grandmother', branch: 'maternal', up: 2, down: 0, named: true, deceased: true, note: 'Maternal grandmother' },
      { id: 'mgf', row: 2, x: 900, y: 298, name: 'Thomas McCabe', rel: 'Maternal Grandfather', branch: 'maternal', up: 2, down: 0, named: true, deceased: true, note: 'Maternal grandfather' },
      { id: 'pgf', row: 2, x: 1090, y: 298, name: 'Fredy Hariz', rel: 'Paternal Grandfather', branch: 'paternal', up: 2, down: 0, named: true, deceased: true, note: 'Paternal grandfather' },
      { id: 'pgm', row: 2, x: 1280, y: 298, name: 'Mosca Daimsis', rel: 'Paternal Grandmother', branch: 'paternal', up: 2, down: 0, named: true, note: 'Paternal grandmother (Daimsis line)' },
      { id: 'c1r2_will', row: 2, x: 1470, y: 298, name: '1st Cousin 2R', rel: '1st Cousin 2R', branch: 'maternal', up: 4, down: 2, named: false, note: 'Inferred parent of William Duggan' },
      { id: 'gu_carine', row: 2, x: 1690, y: 298, name: 'Great-Uncle / Aunt', rel: 'Great-Uncle / Aunt', branch: 'paternal', up: 3, down: 1, named: false, note: 'Parent of Carine Wiersma' },
      { id: 'c1r2_yara', row: 2, x: 1900, y: 298, name: '1st Cousin 2R', rel: '1st Cousin 2R', branch: 'paternal', up: 4, down: 2, named: false, note: 'Grandparent of Yara Succar' },

      { id: 'gg_reid', row: 3, x: 420, y: 178, name: 'Reid Great-GP', rel: 'Maternal Great-Grandparents', branch: 'maternal', up: 3, down: 0, named: false, note: 'Shared by Julie S, Kirsty S, David Hoskins & J Chapman' },
      { id: 'gg_mccabe', row: 3, x: 900, y: 178, name: 'McCabe Great-GP', rel: 'Maternal Great-Grandparents', branch: 'maternal', up: 3, down: 0, named: false, note: 'Parents of Thomas McCabe' },
      { id: 'gg_hariz', row: 3, x: 1230, y: 178, name: 'Hariz Great-GP', rel: 'Paternal Great-Grandparents', branch: 'paternal', up: 3, down: 0, named: false, note: 'Shared by Fredy Hariz & Carine Wiersma' },
      { id: 'gu2_will', row: 3, x: 1470, y: 178, name: '2nd Great-Uncle', rel: '2nd Great-Uncle / Aunt', branch: 'maternal', up: 4, down: 1, named: false, note: 'Ancestor of William Duggan' },
      { id: 'gg_pgm', row: 3, x: 1690, y: 178, name: 'Daimsis Great-GP', rel: 'Paternal Great-Grandparents', branch: 'paternal', up: 3, down: 0, named: false, note: 'Parents of Mosca Daimsis' },
      { id: 'gu2_yara', row: 3, x: 1900, y: 178, name: '2nd Great-Uncle', rel: '2nd Great-Uncle / Aunt', branch: 'paternal', up: 4, down: 1, named: false, note: 'Ancestor of Yara Succar' },

      { id: 'g2_mccabe', row: 4, x: 1185, y: 65, name: '2nd Great-GP (McCabe)', rel: 'Maternal 2nd Great-Grandparents', branch: 'maternal', up: 4, down: 0, named: false, note: 'Shared by Thomas McCabe & William Duggan' },
      { id: 'g2_pgm', row: 4, x: 1795, y: 65, name: '2nd Great-GP (Daimsis)', rel: 'Paternal 2nd Great-Grandparents', branch: 'paternal', up: 4, down: 0, named: false, note: 'Shared by Mosca Daimsis & Yara Succar' }
    ],
    edges: [
      ['you', 'mom'], ['you', 'dad'],
      ['melissa', 'mom'], ['melissa', 'dad'],
      ['mom', 'mgm'], ['mom', 'mgf'],
      ['dad', 'pgf'], ['dad', 'pgm'],
      ['mgm', 'gg_reid'], ['mgf', 'gg_mccabe'],
      ['pgf', 'gg_hariz'], ['pgm', 'gg_pgm'],
      ['gg_mccabe', 'g2_mccabe'], ['gg_pgm', 'g2_pgm'],
      ['gg_reid', 'gu_julie'], ['gu_julie', 'julie'], ['julie', 'kirsty'],
      ['gg_reid', 'gu_david'], ['gu_david', 'c1r_david'], ['c1r_david', 'david'],
      ['gg_reid', 'gu_chap'], ['gu_chap', 'c1r_chap'], ['c1r_chap', 'jchap'],
      ['g2_mccabe', 'gu2_will'], ['gu2_will', 'c1r2_will'], ['c1r2_will', 'william'],
      ['gg_hariz', 'gu_carine'], ['gu_carine', 'carine'],
      ['g2_pgm', 'gu2_yara'], ['gu2_yara', 'c1r2_yara'], ['c1r2_yara', 'c2r1_yara'], ['c2r1_yara', 'yara']
    ]
  }
};
