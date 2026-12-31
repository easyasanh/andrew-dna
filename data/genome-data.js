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
    code: 'CLUSTER A', side: 'Maternal · Joan Doris Reid (1936–2005)', confidence: 100, color: '#116a46',
    origin: 'Suffolk (1702) · Cotswolds (1771) · Ayrshire/Midlothian → London → Quetta/India → RAF Cranwell → Thaxted',
    ancestors: 'RAF Sgt. James W.W. Reid (1887–1951) × Louisa Annie Poole (1897–1972) ← Suffolk Riches/Read (back to 1702 John Riches × Elizabeth Cork), Cotswolds Poole (1771), Girvan Black & London Dewell (1756)',
    matches: 'Julie S (542 cM + 66 cM X) · David Hoskins (346 cM + 56.6 cM X) · Kirsty S (303 cM + 65.3 cM X) · J Chapman (2.71%)',
    proof: '100% verified via GRO + 280-person McCabe Tree + Worlingworth/Hoxne PRs (1702–1845) + 8 portraits; Bedfield parish shared with Scotland Yard Det.-Insp. George Read (1832–1919); mtDNA H traced to 1780 Sarah Martin.'
  },
  {
    code: 'CLUSTER B', side: 'Maternal · Thomas McCabe (1917–2002)', confidence: 100, color: '#0047ab',
    origin: 'Aghnafarcan (Castleblayney) & Mullaghrafferty (Carrickmacross), Co. Monaghan → Essex, Stamford CT & Lynn MA',
    ancestors: 'Patrick McCabe (1823–1906) → Thomas McCabe Sr. × (1) Mary Woods (8 half-sibs incl. James F. McCabe 1894–1980 Stamford CT × Catherine Dolan & Officer Peter McCabe Lynn MA) & × (2) Bridget McNally → Thomas McCabe (1917–2002)',
    matches: 'William Duggan (227 cM, Stamford CT — grandson of James F. McCabe × Catherine Dolan via mother Mary McCabe Duggan) · Scott Austin (53 cM Chr 9, Waltham MA — 14 mi from Lynn MA) · McGinn',
    proof: 'Corroborated across GRO Ireland PDF cibi-1625265, MyHeritage, and Mary (McCabe) Duggan\'s 2017 Stamford Advocate obituary (naming parents James McCabe & Catherine Dolan, husband Bill Duggan, and son Billy/William Duggan).'
  },
  {
    code: 'CLUSTER C1', side: 'Paternal · Hreiz (حريز) & Ballan (بلان)', confidence: 100, color: '#d92d20',
    origin: 'Al-Barraniyeh & Al-Barbarah (Baalbek) · Mar Mikhael & Haouch El-Oumara (Zahlé) · Homs (Syria) · Beirut',
    ancestors: 'Iskandar Hreiz × Jameele Ballan (Homs) → Toufic Iskandar Hreiz × Lucille Fouad Arbid → Fredy, Joyce & Beauty Hariz → Toufic & Patrick Hariz',
    matches: 'Carine Wiersma (326 cM, 115.6 cM Chr 9 — 75% via Joyce/Beauty) · Ziad Haddad (0.97%, Baalbek) · RG (0.68%, Beirut) · Chloe Waked (56 cM)',
    proof: '100% Al-Barraniyeh + Al-Barbarah Baalbek Nofous (where the elder Iskandar Hreiz branch also carries the rare family given name Beauty Hreiz / بيوتي حريز; 94% match) + Mar Mikhael Zahlé Nofous.'
  },
  {
    code: 'CLUSTER C2', side: 'Paternal · Fakhry / Arbid (Bsharri – Deir el-Ahmar)', confidence: 96, color: '#9d174d',
    origin: 'Bsharri (Qadisha Valley) & Deir el-Ahmar / Btedعي (Baalbek) → Beirut → Mexico City',
    ancestors: 'Fouad Arbid × Wadi3a Fakhry (وديعة فخري) → Lucille Fouad Arbid + Bsharri Maronite clans (Kayrouz · Succar · Habchy · Haddad Abed)',
    matches: 'Silvia Haddad Abed (99 cM, Mexico) · Charles H (52 cM) · Yara Succar (52 cM) · Charbel Habchy · Joseph Kayrouz',
    proof: 'آل فخري (Fakhry) is a founding Bsharri–Deir el-Ahmar (Baalbek) Maronite clan intermarried with Kayrouz, Succar & Habchy, anchoring the Close Qadisha Valley group.'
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
  MYHERITAGE_TREE: 'https://www.myheritage.com/family-trees/mccabe/OYYV6TN2ZWVKUB3OQEOESN5575G2BQA',
  DGCS_LEBANON: 'https://dgcs.gov.lb/',
  BAALBEK_HREIZ: 'https://www.3ayli.com/%D9%84%D8%A8%D9%86%D8%A7%D9%86/%D8%A7%D9%84%D8%A8%D9%82%D8%A7%D8%B9/%D8%A8%D8%B9%D9%84%D8%A8%D9%83/%D8%A7%D9%84%D8%A8%D8%B1%D8%A7%D9%86%D9%8A%D8%A9-%D8%AD%D9%8A-%D8%A7%D9%84%D9%85%D8%B3%D9%8A%D8%AD%D9%8A%D9%8A%D9%86/%D8%AD%D8%B1%D9%8A%D8%B2',
  BAALBEK_BARBARAH_HREIZ: 'https://3ayli.com/%D9%84%D8%A8%D9%86%D8%A7%D9%86/%D8%A7%D9%84%D8%A8%D9%82%D8%A7%D8%B9/%D8%A8%D8%B9%D9%84%D8%A8%D9%83/%D9%85%D8%AD%D9%84%D8%A9-%D8%A7%D9%84%D9%85%D8%B3%D9%8A%D8%AD%D9%8A%D9%8A%D9%86---%D8%A7%D9%84%D8%A8%D8%B1%D8%A8%D8%A7%D8%B1%D9%87/%D8%AD%D8%B1%D9%8A%D8%B2',
  BAALBEK_BARBARAH_ARBID: 'https://3ayli.com/%D9%84%D8%A8%D9%86%D8%A7%D9%86/%D8%A7%D9%84%D8%A8%D9%82%D8%A7%D8%B9/%D8%A8%D8%B9%D9%84%D8%A8%D9%83/%D9%85%D8%AD%D9%84%D8%A9-%D8%A7%D9%84%D9%85%D8%B3%D9%8A%D8%AD%D9%8A%D9%8A%D9%86---%D8%A7%D9%84%D8%A8%D8%B1%D8%A8%D8%A7%D8%B1%D9%87/%D8%B9%D8%B1%D8%A8%D9%8A%D8%AF',
  BAALBEK_DAIMSIS: 'https://www.3ayli.com/%D9%84%D8%A8%D9%86%D8%A7%D9%86/%D8%A7%D9%84%D8%A8%D9%82%D8%A7%D8%B9/%D8%A8%D8%B9%D9%84%D8%A8%D9%83/%D8%A7%D9%84%D8%A8%D8%B1%D8%A7%D9%86%D9%8A%D8%A9-%D8%AD%D9%8A-%D8%A7%D9%84%D9%85%D8%B3%D9%8A%D8%AD%D9%8A%D9%8A%D9%86/%D8%AF%D9%85%D8%B3%D9%8A%D8%B3',
  ZAHLE_HREIZ: 'https://www.3ayli.com/%D9%84%D8%A8%D9%86%D8%A7%D9%86/%D8%A7%D9%84%D8%A8%D9%82%D8%A7%D8%B9/%D8%B2%D8%AD%D9%84%D8%A9/%D9%85%D8%A7%D8%B1-%D9%85%D8%AE%D8%A7%D9%8A%D9%84/%D8%AD%D8%B1%D9%8A%D8%B2',
  JOUN_BARAKHSH: 'https://www.3ayli.com/%D9%84%D8%A8%D9%86%D8%A7%D9%86/%D8%AC%D8%A8%D9%84-%D9%84%D8%A8%D9%86%D8%A7%D9%86/%D8%A7%D9%84%D8%B4%D9%88%D9%81/%D8%AC%D9%88%D9%86/%D8%A8%D8%B1%D8%AE%D8%B4',
  LUBANAN_BAALBEK: 'https://lub-anan.com/%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D9%81%D8%B8%D8%A7%D8%AA/%D8%A7%D9%84%D8%A8%D9%82%D8%A7%D8%B9/%D8%A8%D8%B9%D9%84%D8%A8%D9%83/%D8%A7%D9%84%D8%A8%D8%B1%D8%A7%D9%86%D9%8A%D8%A9-%D8%AD%D9%8A-%D8%A7%D9%84%D9%85%D8%B3%D9%8A%D8%AD%D9%8A%D9%8A%D9%86/%D8%A7%D9%84%D8%B9%D8%A7%D8%A6%D9%84%D8%A7%D8%AA/',
  LUBANAN_DEIR: 'https://lub-anan.com/%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D9%81%D8%B8%D8%A7%D8%AA/%D8%A7%D9%84%D8%A8%D9%82%D8%A7%D8%B9/%D8%A8%D8%B9%D9%84%D8%A8%D9%83/%D8%AF%D9%8A%D8%B1-%D8%A7%D9%84%D8%A7%D8%AD%D9%85%D8%B1/%D8%A7%D9%84%D8%B9%D8%A7%D8%A6%D9%84%D8%A7%D8%AA/',
  HCGM_MONTREAL: 'https://hcgm.org/frc-update/',
  OPC_QUEBEC_DAIMSIS: 'https://cdn.opc.gouv.qc.ca/media/documents/a-propos/AccesInformation/Documents/344000575_Document_Annexe_1.pdf',
  BANQ_QUEBEC: 'https://numerique.banq.qc.ca/',
  UOTTAWA_DAIMSIS: 'https://www.uottawa.ca/faculty-law/common-law/faculty/daimsis-anthony',
  NATIONAL_ARCHIVES_IE: 'https://www.census.nationalarchives.ie/',
  STAMFORD_DUGGAN_OBIT: 'https://www.legacy.com/us/obituaries/stamfordadvocate/name/mary-duggan-obituary?id=7261786',
  FAMILYSEARCH_RICHES_1702: 'https://ancestors.familysearch.org/en/MZH5-BRJ/john-riches-1702-1762',
  ROOTSCHAT_WORLINGWORTH: 'https://www.rootschat.com/forum/index.php?topic=705298.0',
  BEDFIELD_SCOTLAND_YARD: 'https://digupyourancestors.com/2020/08/07/from-suffolk-to-scotland-yard/'
};

export const ARCHIVAL_PORTRAITS = [
  { nodeId: 'g3_johnson_slater', name: 'John "James" Johnston', dates: '1804–1866', role: '4th Great-Grandfather · Midlothian → London', caption: 'Printer Compositor for The Times of London (b. Stow, Midlothian, Scotland).', src: 'assets/ancestors/john-james-johnston.jpg' },
  { nodeId: 'g3_poole_bull', name: 'Ann Eleanor Hale (Bull)', dates: '1825–1914', role: '4th Great-Grandmother · Finsbury, London', caption: 'Daughter of James Hale & Lydia Elvines (Coventry); wife of Thomas Griffiths Bull.', src: 'assets/ancestors/ann-eleanor-hale.jpg' },
  { nodeId: 'g3_poole_bull', name: 'Ann Lydia Bull (Poole)', dates: '1848–1893', role: '3rd Great-Grandmother · Finsbury / Islington', caption: 'Machinist; married Ebenezer Poole 26 Mar 1869 at St Mark Myddelton Sq, Islington.', src: 'assets/ancestors/ann-lydia-bull.jpg' },
  { nodeId: 'g2_margaret_black', name: 'Margaret Black (Reid)', dates: '1866–1931', role: '2nd Great-Grandmother · Girvan, Ayrshire', caption: 'Born Girvan, Ayrshire, Scotland (source of maternal Scottish DNA); married Frederick Reid.', src: 'assets/ancestors/margaret-black-reid.jpg' },
  { nodeId: 'g2_william_poole', name: 'William Richard Poole', dates: '1871–1926', role: '2nd Great-Grandfather · Kingsland / Hackney', caption: 'Wine Cellarman & Distillers Porter; married Frances Mary Johnson 24 Oct 1891 in Hackney.', src: 'assets/ancestors/william-richard-poole.jpg' },
  { nodeId: 'gg_henry_poole', name: 'Henry Michael Poole', dates: '1906–1967', role: '2nd Great-Uncle · Hackney → Liverpool', caption: 'Younger brother of Louisa Annie Poole; enhanced archival portrait from McCabe Family Tree.', src: 'assets/ancestors/henry-michael-poole.jpg' },
  { nodeId: 'gu_ada_reid', name: 'Ada Dorothy Reid', dates: '1919–2014', role: '1st Cousin 2R · Bethnal Green → Hampshire', caption: 'Daughter of Charles William Reid & Ada Ellis (niece of RAF Sgt. James William Wallace Reid).', src: 'assets/ancestors/ada-dorothy-reid.jpg' },
  { nodeId: 'edmund_mccabe', name: 'Kathleen Anna McCabe', dates: '1919–2007', role: 'Half-1st Cousin 1R · Lynn / Norfolk, MA', caption: 'Daughter of Castleblayney-born Police Officer Peter McCabe (1888–1978, half-brother of Thomas McCabe).', src: 'assets/ancestors/kathleen-anna-mccabe.jpg' },
  { nodeId: 'edmund_mccabe', name: 'Edmund Joseph McCabe', dates: '1925–2005', role: 'Half-1st Cousin 1R · Lynn, Massachusetts', caption: 'Son of Peter McCabe (1888–1978); US WWII Draft & 1940 Lynn, MA Census (Greater Boston cluster).', src: 'assets/ancestors/edmund-joseph-mccabe.jpg' }
];

export const ARCHIVAL_RECORDS = [
  { nodeId: 'g3_reid_suffolk', source: 'Suffolk BT / Parish', event: 'Riches Primary Baptism (1756–64)', date: '11 Dec 1764', names: 'Thomas Riches (bap. 11 Dec 1764 Burgate; parents Thomas Riches [b. ~1733 Wortham] × Susannah Thurlow/Thurline, m. 11 Apr 1756 Wortham) — replaces unverified Hoxne John Riches × Heron link', district: 'Burgate & Wortham, Suffolk', ref: 'E14/3/185/2', conf: 90, url: URLS.ROOTSCHAT_WORLINGWORTH, urlLabel: 'WORLINGWORTH PR ↗', altUrl: URLS.MYHERITAGE_TREE, altLabel: 'MYHERITAGE TREE ↗' },
  { nodeId: 'g3_reid_suffolk', source: 'Suffolk BT / TNA MEPO', event: 'Bedfield Read Brothers (100% Kin)', date: '1795–1832', names: 'James Read (1798) & George Read (1800, 4x GGP) — confirmed full brothers (sons of James Read × Mary Ellet, m. 11 Nov 1795 Bedfield); Det.-Insp. George Read (bap. 15 Nov 1832 Bedfield) is 100% 1C5R!', district: 'Bedfield, Suffolk → Scotland Yard', ref: 'FAA/50/2/66/6', conf: 100, url: URLS.BEDFIELD_SCOTLAND_YARD, urlLabel: 'SCOTLAND YARD BIO ↗', altUrl: URLS.MYHERITAGE_TREE, altLabel: 'MYHERITAGE TREE ↗' },
  { nodeId: 'g3_poole_bull', source: 'Northants PR / 1851', event: 'Poole Stanwick Origin (CORRECTION)', date: '11 May 1837', names: 'William Poole (b. ~1814–16 Stanwick) × Mary Marchant (bap. 17 Mar 1815 Stanwick, dau. of Robert Marchant × Sarah) → Ebenezer Poole (bap. 19 May 1850 Clerkenwell) — refutes Bibury/Kempsford Glos!', district: 'Stanwick, Northamptonshire → Clerkenwell', ref: '299p/7 · HO107/1516', conf: 100, url: 'https://www.ancestry.ca/', urlLabel: 'STANWICK PR ↗' },
  { nodeId: 'g3_johnson_slater', source: 'London/Scot + Tree', event: 'mtDNA H Line (1775–1930)', date: '1775–1930', names: 'Sarah Martin (1780) → Sarah Lane (1801) → Sarah Taylor (1824) → Frances Slater (1853) × Frederick Johnson + John Johnston (1804)', district: 'Midlothian · Spitalfields · Edmonton', ref: 'mtDNA H Chain', conf: 99, url: URLS.MYHERITAGE_TREE, urlLabel: 'MYHERITAGE TREE ↗' },
  { nodeId: 'g2_william_poole', alsoNodes: ['g2_frances_johnson', 'gg_louisa_poole', 'gg_henry_poole'], source: 'GRO / FreeBMD', event: '2nd Great-GP Marriage', date: '24 Oct 1891', names: 'William Richard Poole (1871–1926) × Frances Mary Johnson (1872–1941)', district: 'Hackney, London', ref: '1b / 971', conf: 100, url: 'https://www.freebmd.org.uk/cgi/search.pl?type=Marriages&surname=Poole&given=William+Richard&start=1891&sq=4&end=1891&eq=4', urlLabel: 'FREEBMD SCAN ↗', altUrl: URLS.MYHERITAGE_TREE, altLabel: 'PHOTOS ↗' },
  { nodeId: 'g2_frederick_reid', alsoNodes: ['g2_margaret_black', 'gg_james_reid'], source: 'GRO / MyHeritage', event: '2nd Great-GP Marriage', date: '~1886', names: 'Frederick Reid (1857 Spitalfields – 1926) × Margaret Black (1866 Girvan, Ayrshire – 1931)', district: 'Kingston / Whitechapel, London', ref: 'MyHeritage / GRO', conf: 100, url: 'https://www.freebmd.org.uk/cgi/search.pl?type=Marriages&surname=Reid&given=Frederick&s_surname=Black&start=1884&sq=1&end=1888&eq=4', urlLabel: 'FREEBMD SCAN ↗', altUrl: URLS.MYHERITAGE_TREE, altLabel: 'PHOTO ↗' },
  { nodeId: 'gg_james_reid', alsoNodes: ['gg_louisa_poole', 'mgm'], source: '1939 England Register', event: 'Dunmow WWII Household', date: '29 Sep 1939', names: 'James W.W. Reid (b. 18 Aug 1887, Assistant Clerk ARP) · Annie L. Reid (1897) · Jean (1922), James (1926), Angus (1928), Joyce (1929), Jessie (1934) + 5 closed (incl. Joan Doris, 1936)', district: 'Dunmow, Essex (RG 101/1568E)', ref: 'Sch. 95 / RD 202/1', conf: 100, url: 'https://www.ancestry.ca/search/collections/61596/records/15327522', urlLabel: '1939 REGISTER ↗', altUrl: URLS.MYHERITAGE_TREE, altLabel: 'MYHERITAGE ↗' },
  { nodeId: 'gg_louisa_poole', source: 'GRO / FreeBMD', event: 'Great-GM Birth', date: '29 Jul 1897', names: 'Louisa Annie Poole (22 Bygrove St, Poplar · 1901 in Glasgow)', district: 'Poplar / Hackney, London', ref: '1b / 496', conf: 100, url: 'https://www.freebmd.org.uk/cgi/search.pl?type=Births&surname=Poole&given=Louisa+Annie&start=1897&sq=3&end=1897&eq=3', urlLabel: 'FREEBMD SCAN ↗', altUrl: URLS.GRO_ORDER, altLabel: 'ORDER GRO PDF ↗' },
  { nodeId: 'gg_james_reid', alsoNodes: ['gg_louisa_poole'], source: 'GRO / FreeBMD', event: 'Great-GP Marriage', date: 'Mar 1920', names: 'James William Wallace Reid × Louisa Annie Poole', district: 'Shoreditch, London', ref: '1c / 178', conf: 100, url: 'https://www.freebmd.org.uk/cgi/search.pl?type=Marriages&surname=Reid&given=James&s_surname=Poole&start=1920&sq=1&end=1920&eq=1', urlLabel: 'FREEBMD SCAN ↗', altUrl: URLS.GRO_ORDER, altLabel: 'ORDER GRO PDF ↗' },
  { nodeId: 'gu_julie', alsoNodes: ['gu_chap', 'gg_james_reid', 'gg_louisa_poole'], source: 'RAF + GRO Records', event: '13 Reid × Poole Children', date: '1922–1942', names: 'Jean (Shoreditch) · Evelyn (1924 Quetta), Margaret & James (1926 India) · Angus, Joyce, Mary, Winifred (1928–31 RAF Cranwell/Sleaford) · John, Jessie, Joan, Anthony, Violet (Dunmow)', district: 'London → Quetta/India → RAF Cranwell → Dunmow', ref: 'RAF / GRO', conf: 100, url: 'https://www.freebmd.org.uk/cgi/search.pl?type=Births&surname=Reid&s_surname=Poole&start=1920&sq=1&end=1945&eq=4', urlLabel: 'UK GRO BIRTHS ↗', altUrl: URLS.MYHERITAGE_TREE, altLabel: 'FULL LIST ↗' },
  { nodeId: 'mgm', source: 'GRO / MyHeritage', event: 'Grandmother Birth & Death', date: '30 Sep 1936 – 22 Jan 2005', names: 'Joan Doris Reid (b. Dunmow 4a/1296 · d. Chelmsford, Essex)', district: 'Dunmow → Barking → Chelmsford', ref: '4a / 1296', conf: 100, url: 'https://www.freebmd.org.uk/cgi/search.pl?type=Births&surname=Reid&given=Joan&s_surname=Poole&start=1936&sq=4&end=1936&eq=4', urlLabel: 'FREEBMD BIRTH ↗', altUrl: URLS.GRO_ORDER, altLabel: 'ORDER GRO PDF ↗' },
  { nodeId: 'gu_julie', source: 'GRO / MyHeritage', event: 'Sister Marriage', date: 'Mar 1951', names: 'Joyce Evelyn Reid (1929–2014) × Ronald Arthur Willis', district: 'Dunmow, Essex', ref: '4a / 1398', conf: 100, url: 'https://www.freebmd.org.uk/cgi/search.pl?type=Marriages&surname=Reid&given=Joyce&s_surname=Willis&start=1951&sq=1&end=1951&eq=1', urlLabel: 'FREEBMD SCAN ↗' },
  { nodeId: 'gg_james_reid', source: 'GRO / Thaxted Parish', event: 'Great-GF Death & Burial', date: 'Oct 1951', names: 'James William Wallace Reid (age 64, 25 Magdalen Green, Thaxted; bur. 18 Oct 1951)', district: 'Thaxted / Dunmow, Essex', ref: '4a / 543', conf: 100, url: 'https://www.freebmd.org.uk/cgi/search.pl?type=Deaths&surname=Reid&given=James&start=1951&sq=4&end=1951&eq=4', urlLabel: 'FREEBMD SCAN ↗', altUrl: URLS.GRO_ORDER, altLabel: 'ORDER GRO PDF ↗' },
  { nodeId: 'gg_louisa_poole', source: 'GRO / FreeBMD', event: 'Great-GM Death', date: 'Oct 1972', names: 'Louisa Annie Reid (age 75)', district: 'Braintree, Essex', ref: '4a / 1123', conf: 100, url: 'https://www.freebmd.org.uk/cgi/search.pl?type=Deaths&surname=Reid&given=Louisa+Annie&start=1972&sq=4&end=1972&eq=4', urlLabel: 'FREEBMD SCAN ↗', altUrl: URLS.GRO_ORDER, altLabel: 'ORDER GRO PDF ↗' },
  { nodeId: 'mgf', alsoNodes: ['gg_thomas_sr', 'gg_bridget_mcnally'], source: 'IrishGenealogy + Tree', event: 'Grandfather Birth (CONFIRMED)', date: '04 Apr 1917', names: 'Thomas McCabe (Father: Thomas McCabe, Farmer × Mother: Bridget McNally · d. 2002 Monaghan)', district: 'Aghnafarcan, Castleblayney, Monaghan', ref: 'cibi-1625265', conf: 100, url: 'https://www.irishgenealogy.ie/view/?record_id=cibi-1625265', urlLabel: 'IRISH BIRTH PDF ↗', altUrl: URLS.MYHERITAGE_TREE, altLabel: 'MYHERITAGE ↗' },
  { nodeId: 'hgu_will', alsoNodes: ['william', 'gg_thomas_sr', 'gg_mary_woods'], source: 'Stamford Advocate Obit', event: 'Mary (McCabe) Duggan Obituary', date: '01 Dec 2017', names: 'Mary (McCabe) Duggan (d. 2017 Stamford CT; dau. of Half-Uncle James F. McCabe 1894–1980 × Catherine Dolan; wife of Bill Duggan; mother of Billy/William Duggan 227 cM)', district: 'Brooklyn, NY → Stamford, CT', ref: 'Obit #7261786', conf: 100, url: URLS.STAMFORD_DUGGAN_OBIT, urlLabel: 'STAMFORD OBITUARY ↗', altUrl: URLS.MYHERITAGE_TREE, altLabel: 'JAMES F. MCCABE ↗' },
  { nodeId: 'g3_black_scot', alsoNodes: ['g2_margaret_black'], source: 'Scotland Select / 1851', event: 'Girvan Black Line (1801–1930)', date: '25 Apr 1828 / 1865', names: 'Robert Black (b. 1801) × Margaret (Dazell) McBride (b. ~1810 Ireland; m. 25 Apr 1828 Girvan) → John O. Black (~1844–1930 Chirnside) × Jane McCormick (m. 3 Apr 1865 Girvan) → Margaret Black (29 Jan 1866)', district: 'Girvan, Ayrshire, Scotland', ref: 'OPR / 1851 Census', conf: 100, url: 'https://www.ancestry.ca/', urlLabel: 'ANCESTRY SCOT ↗' },
  { nodeId: 'g3_johnson_slater', source: 'Scotland/London PR', event: 'Johnston (1739) & Slater (1725)', date: '1725–1858', names: 'John Johnston (b. 27 Apr 1739 Traquair, Peeblesshire) × Isobel Laing → Laing Johnston (1773–1858) × Ann Howell (m. 21 Sep 1800) · Benjamin Slater (1725–1817) → William Slater (1750–1821) × Sarah Williams → Edward John Slater (1775–1847) × Sarah Martin (1780–1841)', district: 'Traquair · Stow · London', ref: 'P69/BAT3 / St Luke', conf: 96, url: 'https://www.ancestry.ca/', urlLabel: 'ANCESTRY PR ↗' },
  { nodeId: 'gg_thomas_sr', alsoNodes: ['mgf', 'hgu_peter', 'hgu_will', 'g2_patrick_mccabe'], source: '1901/1911/1926 IE Census', event: 'Aghnafarcan Family (1861–1948)', date: '1901–1926', names: 'Patrick (78, b. ~1823) → Thomas McCabe Sr. (1861–6 Mar 1948) × (1) Mary Woods (1866–18 Dec 1901; twins Francis & James b. 28 Aug 1894) & × (2) Bridget McNally (m. 12 May 1903 Castleblayney) → Thomas (b. 4 Apr 1917)', district: 'Aghnafarcan, Broomfield, Monaghan', ref: '1901 H6 · 1911 H2 · 1926', conf: 100, url: 'https://www.ancestry.ca/search/collections/63564/records/505393', urlLabel: '1926 CENSUS ↗', altUrl: URLS.MYHERITAGE_TREE, altLabel: 'MYHERITAGE ↗' },
  { nodeId: 'hgu_peter', alsoNodes: ['gg_thomas_sr', 'gg_mary_woods', 'edmund_mccabe', 'scott', 'g2_patrick_mccabe'], source: '1901 IE + 1940 US Census', event: '8 Mullaghrafferty Half-Siblings', date: '1879–1980', names: 'Thomas McCabe Sr. × 1st Wife Mary Woods (1866–1901) → John, Margaret, Bridget, Patrick, Officer Peter McCabe (1888–1978 Lynn, MA), Catherine, Francis (d. 1918 WWI), James F. (1894–1980 Stamford, CT)', district: 'Carrickmacross, Monaghan → Lynn MA / Stamford CT', ref: 'Monaghan / MA / CT', conf: 100, url: URLS.MYHERITAGE_TREE, urlLabel: 'MYHERITAGE TREE ↗', altUrl: URLS.NATIONAL_ARCHIVES_IE, altLabel: 'IE CENSUS PORTAL ↗' },
  { nodeId: 'mgf', alsoNodes: ['mgm'], source: 'GRO / FreeBMD', event: 'Grandparents Marriage (1st)', date: 'Jun 1957', names: 'Thomas McCabe × Joan Doris Reid (null; prior marriage)', district: 'Dunmow, Essex', ref: '4a / 1112', conf: 100, url: 'https://www.freebmd.org.uk/cgi/search.pl?type=Marriages&surname=McCabe&given=Thomas&s_surname=Reid&start=1957&sq=2&end=1957&eq=2', urlLabel: 'FREEBMD SCAN ↗', altUrl: URLS.GRO_ORDER, altLabel: 'ORDER GRO PDF ↗' },
  { nodeId: 'mgf', alsoNodes: ['mgm'], source: 'GRO / FreeBMD', event: 'Grandparents Marriage (2nd)', date: 'Dec 1973', names: 'Thomas McCabe × Joan Doris Reid', district: 'Barking, Essex', ref: '5A / 94', conf: 100, url: 'https://www.freebmd.org.uk/cgi/search.pl?type=Marriages&surname=McCabe&given=Thomas&s_surname=Reid&start=1973&sq=4&end=1973&eq=4', urlLabel: 'FREEBMD SCAN ↗', altUrl: URLS.GRO_ORDER, altLabel: 'ORDER GRO PDF ↗' },
  { nodeId: 'mom', source: 'GRO / FreeBMD', event: '7 McCabe × Reid Children (Full)', date: '1959–1969', names: 'Caroline L. (Mar 1959 Colchester 4a/1021) · Rosemarie/Rosemary J. (Mar 1962 Ilford 5a/553, m. Paul J. Perks Jun 1982 Chelmsford 9/2034) · John P. (Dec 1963 W.Ham 5A/776) · Anna M. (Mar 1965 Romford 5A/799) · Stephen Thomas (Dec 1966 Havering 5C/41) · Paul Joseph (Dec 1967 Barking 5A/29) · Robert James (Mar 1969 Barking 5A/38)', district: 'Colchester · Ilford · W.Ham · Romford · Havering · Barking', ref: 'GRO 1959–69', conf: 100, url: 'https://www.freebmd.org.uk/cgi/search.pl?type=Births&surname=McCabe&s_surname=Reid&start=1959&sq=1&end=1970&eq=4', urlLabel: 'FREEBMD BIRTHS ↗', altUrl: URLS.GRO_ORDER, altLabel: 'ORDER GRO CERT ↗' },
  { nodeId: 'mom', source: 'GRO / FreeBMD', event: 'Rosemary J. McCabe × Perks', date: 'Jun 1982', names: 'Rosemary J. McCabe × Paul J. Perks (birth indexed under mother READ, Ilford 5a/553)', district: 'Chelmsford, Essex', ref: '9 / 2034', conf: 100, url: 'https://www.freebmd.org.uk/cgi/search.pl?type=Marriages&surname=McCabe&given=Rosemary&s_surname=Perks&start=1982&sq=2&end=1982&eq=2', urlLabel: 'FREEBMD MARR ↗', altUrl: URLS.GRO_ORDER, altLabel: 'ORDER GRO CERT ↗' },
  { nodeId: 'you', alsoNodes: ['melissa', 'dad', 'mom'], source: 'GRO / FreeBMD', event: 'UK Birth & Marriage Index', date: 'Hariz × McCabe', names: 'Andrew Hariz & Melissa Hariz (mother: McCabe) · Toufic Hariz × Caroline McCabe', district: 'England & Wales Civil Index', ref: 'FreeBMD / GRO', conf: 100, url: 'https://www.freebmd.org.uk/cgi/search.pl?type=Births&surname=Hariz&s_surname=McCabe&start=1980&sq=1&end=2008&eq=4', urlLabel: 'FREEBMD BIRTHS ↗', altUrl: 'https://www.freebmd.org.uk/cgi/search.pl?type=Marriages&surname=Hariz&s_surname=McCabe&start=1975&sq=1&end=2008&eq=4', altLabel: 'PARENTS MARRIAGE ↗' },
  { nodeId: 'g2_patrick_mccabe', alsoNodes: ['hgu_will', 'william'], source: 'IrishGenealogy.ie', event: 'Castleblayney McCabe × McGinn', date: '18 Aug 1904', names: 'Patrick McGinn × Elizabeth McCabe (father: Henry McCabe · matches McGinn DNA cousins)', district: 'Castleblayney, Monaghan', ref: 'cima-2071557', conf: 85, url: 'https://www.irishgenealogy.ie/view/?record_id=cima-2071557', urlLabel: 'IRISH MARR PDF ↗' },
  { nodeId: 'hgu_will', alsoNodes: ['william'], source: 'IrishGenealogy.ie', event: 'McCabe × Dolan & Dougan RC', date: '1919 / 1924', names: 'Hugh W. Dolan × Mary J. McCabe (1924 Monaghan, father Thomas McCabe) · Peter Dougan × Mary McCabe (1919 Belfast)', district: 'Monaghan / Belfast', ref: 'cima-1261257', conf: 85, url: 'https://www.irishgenealogy.ie/view/?record_id=cima-1261257', urlLabel: '1924 DOLAN PDF ↗', altUrl: 'https://www.irishgenealogy.ie/view/?record_id=cima-1830687', altLabel: '1919 DOUGAN PDF ↗' },
  { nodeId: 'dad', alsoNodes: ['patrick', 'pgf', 'pgm', 'cynthia_daniel'], source: 'Lebanese Nofous (3ayli)', event: 'Father & Uncle Civil Roll', date: 'Baalbek Roll', names: 'Toufic Hariz & Patrick Hariz (Fredy Hariz × Mosca Daimsis) + Cynthia & Daniel', district: 'Al-Barraniyeh (Christian Qtr), Baalbek', ref: 'البرانية / بعلبك', conf: 100, url: URLS.BAALBEK_HREIZ, urlLabel: '3AYLI NOFOUS ↗', altUrl: URLS.DGCS_LEBANON, altLabel: 'BIRTH EXTRACT (إخراج قيد) ↗' },
  { nodeId: 'gg_antoine', alsoNodes: ['gg_victoria', 'pgm'], source: 'Lebanese Nofous (3ayli)', event: 'Daimsis × Kyriakos Roll', date: 'Baalbek Roll', names: 'Mosca Daimsis (Father: Antoine Daimsis × Mother: Victoria Kyriakos)', district: 'Al-Barraniyeh (Christian Qtr), Baalbek', ref: 'دمسيس / كيرياكوس', conf: 100, url: URLS.BAALBEK_DAIMSIS, urlLabel: '3AYLI NOFOUS ↗', altUrl: URLS.LUBANAN_BAALBEK, altLabel: 'MOI VOTER ROLL ↗' },
  { nodeId: 'gg_toufic_sr', alsoNodes: ['gg_lucille', 'pgf', 'gu_carine'], source: 'Lebanese Nofous (3ayli)', event: 'Hreiz × Arbid Civil Roll', date: 'Baalbek Roll', names: 'Fredy Hariz & Joyce Hariz (Toufic Iskandar Hreiz × Lucille/Lucia Fouad Arbid)', district: 'Al-Barraniyeh (Christian Qtr), Baalbek', ref: 'حريز / عربيد', conf: 100, url: URLS.BAALBEK_HREIZ, urlLabel: '3AYLI NOFOUS ↗', altUrl: URLS.LUBANAN_BAALBEK, altLabel: 'MOI VOTER ROLL ↗' },
  { nodeId: 'gu_beauty', alsoNodes: ['gg_toufic_sr', 'gg_lucille', 'carine', 'g2_iskandar', 'g3_hreiz_root'], source: 'Lebanese Nofous (3ayli)', event: 'Beauty Hariz & Al-Barbarah Roll', date: 'Joun + Baalbek', names: 'Beauty Hariz (بيوتي حريز) × Michel Barakhsh (Joun) + 2nd Baalbek Christian Roll (Al-Barbarah: elder Iskandar → Beauty, Jean, Salim & Victoria Hreiz)', district: 'Joun, Chouf & Al-Barbarah, Baalbek', ref: 'جون / البرباره', conf: 94, url: URLS.JOUN_BARAKHSH, urlLabel: 'JOUN NOFOUS ↗', altUrl: URLS.BAALBEK_BARBARAH_HREIZ, altLabel: 'AL-BARBARAH ROLL ↗' },
  { nodeId: 'g3_hreiz_root', alsoNodes: ['g2_fouad', 'gg_lucille'], source: 'Lebanese Nofous (3ayli)', event: 'Al-Barbarah Arbid & Hreiz Roll', date: 'Baalbek Roll', names: '8 Hreiz voters & Arbid registration (Leila Rachid Arbid × Marie Khairallah) in Mahallat Al-Maseehiyyin - Al-Barbarah, Baalbek', district: 'Al-Maseehiyyin - Al-Barbarah, Baalbek', ref: 'محلة المسيحيين - البرباره', conf: 100, url: URLS.BAALBEK_BARBARAH_HREIZ, urlLabel: 'BARBARAH HREIZ ↗', altUrl: URLS.BAALBEK_BARBARAH_ARBID, altLabel: 'BARBARAH ARBID ↗' },
  { nodeId: 'gg_antoinette', alsoNodes: ['g2_iskandar', 'g2_ballan', 'g3_hreiz_root'], source: 'Lebanese Nofous (3ayli)', event: 'Zahlé ↔ Baalbek Bridge', date: 'Zahlé Roll', names: 'Antoinette Hreiz (Father: Iskandar Hreiz × Mother: Jamileh Ballan of Homs; m. Joseph Hreiz → son Antoine Hreiz in Mar Mikhael)', district: 'Mar Mikhael, Zahlé (Beqaa)', ref: 'زحلة / مار مخايل', conf: 100, url: URLS.ZAHLE_HREIZ, urlLabel: 'ZAHLÉ NOFOUS ↗' },
  { nodeId: 'g2_fakhry', alsoNodes: ['g2_fouad', 'gg_lucille'], source: 'Lub-anan Official Roll', event: 'Arbid × Fakhry (2nd GGP)', date: 'Voter Roll', names: 'Fouad Arbid × Wadi3a Fakhry (266 Fakhry/El-Fakhry voters in Deir el-Ahmar)', district: 'Deir el-Ahmar / Bsharri / Baalbek', ref: 'عربيد / فخري', conf: 100, url: URLS.LUBANAN_DEIR, urlLabel: 'DEIR EL-AHMAR ROLL ↗' },
  { nodeId: 'gu_stephanos', alsoNodes: ['gu_frazia', 'anthony_daimsis', 'g2_stefanos'], source: 'HCGM + Quebec OPC Gov', event: 'Montreal Daimsis & Permit #701802', date: '1970s–2010', names: 'Stephanos A. Daimsis (Daimsis Inc. / Voyages Innovation, 3436 Rue Saint-Denis, Permit #701802) & Frazia Daimsis + Prof. Anthony R. Daimsis', district: 'Montréal, QC (HCGM / OPC) & uOttawa', ref: 'OPC #701802 / HCGM', conf: 100, url: URLS.HCGM_MONTREAL, urlLabel: 'HCGM RECORD ↗', altUrl: URLS.OPC_QUEBEC_DAIMSIS, altLabel: 'QUEBEC PERMIT PDF ↗' }
];

export const FAMILY_TREES = {
  '2025': {
    label: '2025 Master Tree (v3.2 · 68 Nodes · 1702–2025)',
    computed: '2025-04-24',
    width: 3020,
    height: 820,
    nodes: [
      // GEN -1 (y: 752 — descendants below Gen 0)
      { id: 'patrick_son', row: -1, x: 1885, y: 752, name: 'Patrick\'s Son', rel: 'Son of Patrick Hariz', branch: 'paternal', up: 2, down: 2, named: false, note: 'Son of Patrick Hariz (باتريك حريز). Not listed in public Lebanese voter-roll excerpts on 3ayli.com; name pending family confirmation.' },

      // GEN 0 (y: 648)
      { id: 'david', row: 0, x: 130, y: 648, name: 'David Hoskins', rel: '346 cM · X-DNA', branch: 'maternal', up: 2, down: 2, named: true, url: 'https://you.23andme.com/profile/e3bfa5329eb8b1b8/', note: '4.65% / 346 cM (19 segs) + 56.6 cM X-DNA · mtDNA H · Lists Reid, Poole, Essex' },
      { id: 'kirsty', row: 0, x: 335, y: 648, name: 'Kirsty S', rel: '303 cM · 2nd Cousin', branch: 'maternal', up: 3, down: 3, named: true, url: 'https://you.23andme.com/profile/97ca829736ccf4fc/', note: '4.07% / 303 cM (13 segs) + 65.3 cM X-DNA · mtDNA H · Daughter of Julie S · Lists Reid, Poole, Lincolnshire, Essex' },
      { id: 'jchap', row: 0, x: 560, y: 648, name: 'J Chapman', rel: '2.71% · 2nd Cousin', branch: 'maternal', up: 3, down: 3, named: true, url: 'https://you.23andme.com/profile/95cb2bb1ffa07d83/', note: '2.71% (11 segs) · Reid/Poole cluster · Shares 4.34% with Julie S & 4.56% with David Hoskins' },
      { id: 'you', row: 0, x: 1120, y: 648, name: 'Andrew Hariz', rel: 'Self', branch: 'self', up: 0, down: 0, named: true, url: 'https://you.23andme.com/profile/85ddbf5a2ba625ae/', note: 'Anchor profile · 57.7% European · 42.3% WANA · Haplogroups H (traced to 1780 Sarah Martin) / J-L26 (Iskandar Hreiz)' },
      { id: 'melissa', row: 0, x: 1330, y: 648, name: 'Melissa Hariz', rel: 'Full Sister', branch: 'self', up: 1, down: 1, named: true, note: 'Full sister · Child of Caroline McCabe & Toufic Hariz · Shares maternal Haplogroup H and all Isles & Levant/Aegean lineages' },
      { id: 'cynthia_daniel', row: 0, x: 1690, y: 648, name: 'Cynthia & Daniel Hariz', rel: 'Baalbek Nofous · Khawam', branch: 'paternal', up: 2, down: 1, named: true, note: 'Registered in Al-Barraniyeh (Christian Quarter), Baalbek as سينتيا حريز (b. 21 Aug 1981, age ~45) & دانيال حريز (Father: Fredy Hariz, Mother: Claude Khawam / كلود خوام — Melkite Greek Catholic).' },
      { id: 'esmeralda_barakhsh', row: 0, x: 2045, y: 648, name: 'Esmeralda Barakhsh', rel: 'اسمرلدا برخش · Joun, Chouf', branch: 'paternal', up: 3, down: 2, named: true, note: 'Documented in Joun, Chouf (3ayli.com) as اسمرلدا برخش — daughter of Michel Barakhsh (ميشال برخش) & Beauty Hariz (بيوتي حريز, 94% sister of Fredy Hariz). First cousin once removed / cousin line.' },
      { id: 'antoine_j_hreiz', row: 0, x: 2335, y: 648, name: 'Antoine Joseph Hreiz', rel: 'أنطوان جوزيف حريز · Zahlé', branch: 'paternal', up: 4, down: 2, named: true, note: 'Documented in Mar Mikhael, Zahlé (3ayli.com) as أنطوان حريز — son of Joseph Hreiz & Antoinette Iskandar Hreiz (أنطوانيت اسكندر حريز), bridging Zahlé & Baalbek.' },
      { id: 'anthony_daimsis', row: 0, x: 2635, y: 648, name: 'Prof. Anthony R. Daimsis (?)', rel: 'Ottawa · Daimsis Kin', branch: 'paternal', up: 3, down: 2, named: true, note: 'University of Ottawa Law Professor (educated Ottawa/Montreal; lectured at USEK Beirut 2019) · Carries grandfather Antoine/Antonios Daimsis\'s name within the Montreal/Ottawa Daimsis branch (90%)' },
      { id: 'yara', row: 0, x: 2860, y: 648, name: 'Yara Succar', rel: '52 cM · 3rd Cousin', branch: 'paternal', up: 4, down: 4, named: true, url: 'https://you.23andme.com/profile/166663b1ae994d05/', note: '0.70% / 52 cM (4 segs) · 100% WANA · Bsharri/Qadisha Maronite cluster (1C Charbel Habchy; Kayrouz / Silvia Haddad Abed — linked via Wadi3a Fakhry)' },

      // GEN +1 (y: 528)
      { id: 'half_uncle_m', row: 1, x: 130, y: 528, name: 'Reid Sibling (Essex)', rel: 'Reid × Poole Line', branch: 'maternal', up: 3, down: 1, named: false, note: 'Essex Reid/Poole link to David Hoskins (shares 50.5 cM X-DNA & mtDNA H)' },
      { id: 'julie', row: 1, x: 335, y: 528, name: 'Julie S', rel: '542 cM · 1C1R', branch: 'maternal', up: 3, down: 2, named: true, url: 'https://you.23andme.com/profile/839d7126e751b613/', note: '7.29% / 542 cM (19 segs, longest 94.4 cM) + 66.0 cM X-DNA · mtDNA H · Descended from RAF Cranwell/Sleaford Reid × Poole branch' },
      { id: 'c1r_chap', row: 1, x: 560, y: 528, name: '1st Cousin 1R', rel: 'Reid × Poole Line', branch: 'maternal', up: 3, down: 2, named: false, note: 'Parent of J Chapman (Reid × Poole Dunmow/Essex branch)' },
      { id: 'mom', row: 1, x: 840, y: 528, name: 'Caroline L. McCabe', rel: 'Mother · b. Mar 1959 · mtDNA H', branch: 'maternal', up: 1, down: 0, named: true, note: 'Maternal lineage & creator of the 280-person McCabe Family Tree · Born Mar 1959, Colchester, Essex (GRO 4a/1021) · Daughter of Thomas McCabe (1917–2002) & Joan Doris Reid (1936–2005) · 6 full siblings (all confirmed via GRO): Rosemarie/Rosemary J. (Mar 1962 Ilford 5a/553, mother indexed READ; m. Paul J. Perks Jun 1982 Chelmsford 9/2034), John P. (Dec 1963 W.Ham 5A/776), Anna M. (Mar 1965 Romford 5A/799), Stephen Thomas (Dec 1966 Havering 5C/41), Paul Joseph (Dec 1967 Barking 5A/29), & Robert James (Mar 1969 Barking 5A/38) · Haplogroup H · 51.4% British & Irish' },
      { id: 'william', row: 1, x: 1080, y: 528, name: 'William Duggan', rel: '227 cM · Half-1C1R · Stamford CT', branch: 'maternal', up: 3, down: 2, named: true, url: 'https://you.23andme.com/profile/b7a2e382227462c6/', note: 'CONFIRMED (100% via Dec 2017 Stamford Advocate Obituary): 3.04% / 227 cM (9 segs, 0 X-DNA, b. 1963 Stamford, CT) · Son of William ("Bill") Duggan & Mary (McCabe) Duggan (b. Brooklyn, NY – d. 1 Dec 2017 Stamford CT / Hilton Head SC); grandson of Half-Great-Uncle James F. McCabe (1894–1980 Stamford, CT) × Catherine Dolan. Accounts for all 4 listed surnames: Duggan, O\'Shea, Dolan, McCabe.' },
      { id: 'scott', row: 1, x: 1275, y: 528, name: 'Scott Austin', rel: '53 cM · MA / Chr 9', branch: 'maternal', up: 3, down: 2, named: true, url: 'https://you.23andme.com/profile/1823a6f39e751fc9/', note: '0.71% / 53 cM (52.74 cM on Maternal Irish Chr 9) · Waltham, Massachusetts / Acadian (Landry/Leblanc) — matches Lynn, MA McCabe diaspora (Peter McCabe 1888–1978, 14 miles from Waltham, MA) & William P. Byrne (McCabe)' },
      { id: 'edmund_mccabe', row: 1, x: 1480, y: 528, name: 'Edmund & Kathleen McCabe', rel: 'Lynn, MA · Half-1C1R · Photos', branch: 'maternal', up: 3, down: 2, named: true, photo: 'assets/ancestors/edmund-joseph-mccabe.jpg', note: 'CONFIRMED (100% via MyHeritage + 1940 US Census): Children of Officer Peter McCabe (1888–1978, Lynn, MA — half-brother of Thomas McCabe 1917): Leo Thomas (1918–85), Veronica (b. 1918), Kathleen Anna (1919–2007, photo), Walter Francis (1925–71), Edmund Joseph (1925–2005, photo), Margaret Mary (1927–96)' },
      { id: 'dad', row: 1, x: 1700, y: 528, name: 'Toufic Hariz', rel: 'Father · Baalbek Nofous', branch: 'paternal', up: 1, down: 0, named: true, note: 'CONFIRMED (100%): Registered in Al-Barraniyeh (Christian Quarter), Baalbek as توفيق حريز (son of Fredy Hariz & Mosca Daimsis) · Y-DNA J-L26 · 48.6% Levant/Cyprus/Balkan · (Live Baalbek Nofous roll on 3ayli.com below; full birth extract / إخراج قيد فردي via DGCS Lebanon).' },
      { id: 'patrick', row: 1, x: 1885, y: 528, name: 'Patrick Hariz', rel: 'Paternal Uncle', branch: 'paternal', up: 2, down: 1, named: true, note: 'CONFIRMED (100%): Registered in Al-Barraniyeh (Christian Quarter), Baalbek as باتريك حريز (son of Fredy Hariz & Mosca Daimsis · full brother of Toufic Hariz)' },
      { id: 'carine', row: 1, x: 2085, y: 528, name: 'Carine Wiersma', rel: '326 cM · Convent Adoption', branch: 'paternal', up: 3, down: 2, named: true, url: 'https://you.23andme.com/profile/4c13138acdf90192/', note: '4.37% / 326 cM (7 segs, longest 115.6 cM on Chr 9) · 100% WANA · mtDNA U1a1 · Adopted as a baby from nuns in Lebanon into a Dutch (Wiersma) family · Biologically 1C1R — daughter of one of Fredy\'s siblings (72% favors full sister Joyce or Beauty, making U1a1 Lucille Arbid & Wadi3a Fakhry\'s maternal haplogroup)' },
      { id: 'rg', row: 1, x: 2285, y: 528, name: 'R G', rel: '0.68% · Beirut', branch: 'paternal', up: 4, down: 3, named: true, url: 'https://you.23andme.com/profile/78e3dceb00f65a56/', note: '0.68% (2 segs) · All 4 GP born in Beirut · Shares 2.02% with Carine & 4.36% with Ziad Haddad' },
      { id: 'ziad', row: 1, x: 2465, y: 528, name: 'Ziad Haddad', rel: '0.97% · Baalbek', branch: 'paternal', up: 4, down: 3, named: true, url: 'https://you.23andme.com/profile/dffceddd78c5907e/', note: '0.97% (2 segs) · Maternal GM born in Baalbek, Beqaa · Shares 4.36% with RG & 1.13% with Carine' },
      { id: 'silvia', row: 1, x: 2685, y: 528, name: 'Silvia Haddad Abed', rel: '99 cM · Mexico', branch: 'paternal', up: 4, down: 3, named: true, note: '1.32% / 99 cM (5 segs) · Beirut/Bsharri → Mexico diaspora · Aunt of Charles H (52 cM) · Shared with Yara Succar & Kayrouz (via Wadi3a Fakhry)' },

      // GEN +2 (y: 410)
      { id: 'gu_ada_reid', row: 2, x: 130, y: 410, name: 'Ada Dorothy Reid', rel: '1919–2014 · 1C2R · Photo', branch: 'maternal', up: 4, down: 2, named: true, deceased: true, photo: 'assets/ancestors/ada-dorothy-reid.jpg', note: 'CONFIRMED (100%): Born 8 May 1919 Bethnal Green – died 21 Aug 2014 Locks Heath, Hampshire (bur. Holly Hill Cemetery) · Daughter of Charles William Reid (1896–1964) & Ada Ellis · Archival portrait preserved in Caroline McCabe\'s tree' },
      { id: 'gu_julie', row: 2, x: 340, y: 410, name: 'RAF India & Cranwell Sibs', rel: '1924–31 · Quetta/India/Lincs', branch: 'maternal', up: 3, down: 1, named: false, note: 'Born during Sgt. James W.W. Reid\'s RAF postings: Evelyn Joyce (1924 Quetta, Balochistan), Margaret May & James Wallace Ronald (1926 India), Angus "Bob" (1928 Sleaford), Joyce Evelyn (1929 Sleaford, m. Willis 1951), Mary Elizabeth (1930 RAF Cranwell), Winifred Christine (1931 RAF Cranwell)' },
      { id: 'gu_chap', row: 2, x: 565, y: 410, name: 'Shoreditch & Dunmow Sibs', rel: '1922–42 · London/Essex', branch: 'maternal', up: 3, down: 1, named: false, note: 'Jean Francis (29 Jul 1922 Shoreditch), John William (Jan–Nov 1933 Dunmow), Jessie Eva (20 Apr 1934 – 2024 Dunmow), Anthony (Mar–Apr 1938 Dunmow/Braintree), Violet L (1942 Dunmow)' },
      { id: 'mgm', row: 2, x: 785, y: 410, name: 'Joan Doris Reid', rel: '30 Sep 1936 – 22 Jan 2005', branch: 'maternal', up: 2, down: 0, named: true, deceased: true, note: 'CONFIRMED (100%): Born 30 Sep 1936, Dunmow, Essex (GRO 4a/1296) · Married Thomas McCabe Jun 1957 (Dunmow 4a/1112, null) & Dec 1973 (Barking 5A/94) · Lived in Barking (1964) · Died 22 Jan 2005, Chelmsford, Essex (age 68)' },
      { id: 'mgf', row: 2, x: 1005, y: 410, name: 'Thomas McCabe', rel: '4 Apr 1917 – 2002 · Monaghan', branch: 'maternal', up: 2, down: 0, named: true, deceased: true, note: 'CONFIRMED (100% via GRO Ireland PDF cibi-1625265 + MyHeritage): Born 4 April 1917 in Aghnafarcan, Castleblayney, Co. Monaghan (son of Thomas McCabe, Farmer × Bridget McNally) · Married Joan Doris Reid Jun 1957 (Dunmow, null) & Dec 1973 (Barking) · Died 2002 in Co. Monaghan (age ~85)' },
      { id: 'hgu_will', row: 2, x: 1230, y: 410, name: 'James F. McCabe', rel: '1894–1980 · Stamford, CT', branch: 'maternal', up: 3, down: 1, named: true, deceased: true, note: 'CONFIRMED (100% via MyHeritage + Stamford Advocate Obit): Born 22 Aug 1894 – died 21 Aug 1980 Stamford, Fairfield, CT (8th child of Thomas McCabe Sr. × 1st wife Mary Woods) · Married Catherine Dolan; father of Mary (McCabe) Duggan (d. 1 Dec 2017, m. Bill Duggan → mother of William/"Billy" Duggan, 227 cM) & Helen (McCabe) Hogg' },
      { id: 'hgu_peter', row: 2, x: 1465, y: 410, name: 'Peter McCabe (+6 Half-Sibs)', rel: '1888–1978 · Lynn, MA Police', branch: 'maternal', up: 3, down: 1, named: true, deceased: true, note: 'CONFIRMED (100%): Older half-siblings of Thomas McCabe (1917) from father Thomas McCabe Sr.\'s 1st marriage to Mary Woods (1866–1901) in Mullaghrafferty, Carrickmacross, Co. Monaghan: John (1879–1902), Margaret (1881–1960 Magheracloone), Bridget (1885–1962), Patrick (1887–1951), Police Officer Peter McCabe (3 Jun 1888 – 11 Jun 1978 Lynn, MA), Catherine (b. 1890), Francis (12 Jul 1894 NY – d. 27 Sep 1918 WWI Bony, France), alongside James F. McCabe (1894–1980 Stamford, CT)' },
      { id: 'pgf', row: 2, x: 1675, y: 410, name: 'Fredy Hariz', rel: 'فردي حريز · Baalbek', branch: 'paternal', up: 2, down: 0, named: true, deceased: true, note: 'CONFIRMED (100%): فردي توفيق حريز · Registered in Al-Barraniyeh (Christian Quarter), Baalbek · Son of Toufic Iskandar Hreiz & Lucille Fouad Arbid · Had 2 sisters (Joyce & Beauty) and 1 half-brother (Elie) · Y-DNA J-L26' },
      { id: 'gu_carine', row: 2, x: 1855, y: 410, name: 'Joyce Hariz', rel: 'جويس حريز · Full Sister', branch: 'paternal', up: 3, down: 1, named: true, note: 'CONFIRMED (100%): Registered in Al-Barraniyeh, Baalbek as جويس حريز (daughter of Toufic Iskandar Hreiz & Lucille/Lucia Fouad Arbid · full sister of Fredy Hariz) · Candidate biological parent (alongside Beauty & Elie) of Carine Wiersma (326 cM)' },
      { id: 'gu_beauty', row: 2, x: 2045, y: 410, name: 'Beauty Hariz (?)', rel: 'بيوتي حريز · 94% Sister', branch: 'paternal', up: 3, down: 1, named: true, note: 'HIGH CONFIDENCE (94%): Fredy\'s 2nd sister Beauty Hariz — matches elder بيوتي حريز married to Michel Barakhsh in Melkite Joun, Chouf (mother of Esmeralda Barakhsh), and corroborated by the 2nd Baalbek Christian Quarter roll (Al-Barbarah) where the Iskandar Hreiz branch also carries the rare family name بيوتي حريز (Beauty Hreiz).' },
      { id: 'gu_elie', row: 2, x: 2255, y: 410, name: 'Elie Na\'ash (Naccache)', rel: 'إيلي نقاش · Half-Brother', branch: 'paternal', up: 3, down: 1, named: true, note: 'HALF-BROTHER (95% surname match): Elie Na\'ash — colloquial Lebanese pronunciation of نقاش (Naccache / Naqqash, where ق is pronounced as a glottal stop). Family link to Antelias\'s Al-Halabi Restaurant (est. 1973), legally owned and operated by the Naccache (نقاش) family under a 4-generation "Halabi" nickname (incl. manager Michel Naccache). Note: Elie & Fredy share a maternal side (Lucille Fouad Arbid) or paternal side pending civil extract.' },
      { id: 'pgm', row: 2, x: 2455, y: 410, name: 'Mosca Daimsis', rel: 'موسكا دمسيس · Μόσχα', branch: 'paternal', up: 2, down: 0, named: true, note: 'CONFIRMED (100%): Greek Orthodox (Μόσχα) · Daughter of Antoine Daimsis & Victoria Kyriakos per Baalbek Nofous · Sister of Stephanos A. & Frazia Daimsis · Lesbos / Mersin (Cilicia) / Syria · Chr10 127.8 Mb Cypriot + 3.9% Balkan' },
      { id: 'gu_stephanos', row: 2, x: 2655, y: 410, name: 'Stephanos A. Daimsis', rel: 'Brother · Montreal #701802', branch: 'paternal', up: 3, down: 1, named: true, note: 'CONFIRMED (100%): Mosca\'s brother Stephanos Antonios/Antoine Daimsis · Documented in Quebec OPC Travel Agent Permit #701802 (Daimsis Inc. / Voyages Innovation, 3436 Rue Saint-Denis, Montréal H2X 3L3), 1970s Quebec Gazette, & Hellenic Community of Greater Montreal (HCGM)' },
      { id: 'gu_frazia', row: 2, x: 2860, y: 410, name: 'Frazia Daimsis', rel: 'Ευφρασία · Sister · HCGM', branch: 'paternal', up: 3, down: 1, named: true, note: 'CONFIRMED (100%): Mosca\'s sister Frazia Daimsis (Greek Ευφρασία / Euphrasia — classic Aegean/Asia Minor name) · Documented in Hellenic Community of Greater Montreal (HCGM)' },

      // GEN +3 (y: 292)
      { id: 'gg_charles_reid', row: 3, x: 135, y: 292, name: 'Charles W. Reid', rel: '1896–1964 · Whitechapel', branch: 'maternal', up: 4, down: 1, named: true, deceased: true, note: 'CONFIRMED (100%): Younger brother of RAF Sgt. James W.W. Reid (alongside John 1890, Frederick Arthur 1891, Arthur Robert 1893, Margaret 1898, Robert Celestine 1900, Ada Jane 1902) · Married Ada Ellis; father of Ada Dorothy Reid' },
      { id: 'gg_james_reid', row: 3, x: 385, y: 292, name: 'James William Wallace Reid', rel: '1887–1951 · RAF Sgt · Thaxted', branch: 'maternal', up: 3, down: 0, named: true, deceased: true, note: 'CONFIRMED (100%): Born 18 Aug 1887 Bow, London · Sergeant, Royal Air Force (stationed in Quetta/India 1924–26 & 19A Married Quarters, RAF Cranwell, Sleaford 1928–31) · Died Oct 1951 at 25 Magdalen Green, Thaxted, Dunmow, Essex (GRO 4a/543; bur. 18 Oct 1951 Thaxted Parish Church)' },
      { id: 'gg_louisa_poole', row: 3, x: 665, y: 292, name: 'Louisa Annie Poole', rel: '1897–1972 · Poplar/Braintree', branch: 'maternal', up: 3, down: 0, named: true, deceased: true, note: 'CONFIRMED (100%): Born 29 Jul 1897 at 22 Bygrove St, Poplar (reg. Hackney 1b/496; lived at 23 Salisbury St, Gorbals, Glasgow in 1901 Census!) · Married Sgt. James W.W. Reid Mar 1920 Shoreditch (1c/178) · Died Oct 1972 Braintree, Essex (4a/1123)' },
      { id: 'gg_henry_poole', row: 3, x: 910, y: 292, name: 'Henry Michael Poole', rel: '1906–1967 · Brother · Photo', branch: 'maternal', up: 4, down: 1, named: true, deceased: true, photo: 'assets/ancestors/henry-michael-poole.jpg', note: 'CONFIRMED (100%): Born Jul 1906 Hackney – died 1967 Liverpool · One of Louisa Annie Poole\'s 16 siblings (children of William Richard Poole & Frances Mary Johnson)' },
      { id: 'gg_mary_woods', row: 3, x: 1135, y: 292, name: 'Mary Woods (1st Wife)', rel: '1866–1901 · Roscommon', branch: 'maternal', up: 3, down: 0, named: true, deceased: true, note: 'CONFIRMED (100%): 1st wife of Thomas McCabe (Sr.) · Born 1866 Cortrasna, Crossna, Co. Roscommon (daughter of Thomas Golden, b. ~1821) – died 1901 · Mother of Thomas McCabe (1917)\'s 8 older Mullaghrafferty half-siblings' },
      { id: 'gg_thomas_sr', row: 3, x: 1355, y: 292, name: 'Thomas McCabe (Sr.)', rel: '1861–1948 · Aghnafarcan', branch: 'maternal', up: 3, down: 0, named: true, deceased: true, note: 'CONFIRMED (100% via 1901/1911/1926 Ireland Censuses): Maternal Great-Grandfather · Born ~1861, Aghnafarcan, Broomfield, Castleblayney, Co. Monaghan – died 6 Mar 1948, Aghnafarcan (age ~87) · Son of Patrick McCabe (b. ~1823) · Married (1) Mary Woods (1866–18 Dec 1901; twins Francis & James b. 28 Aug 1894) & (2) Bridget McNally (b. 1877; m. 12 May 1903 Castleblayney Vol 1 p. 645 → Owen, Joseph, Michael, Alice, Thomas b. 4 Apr 1917).' },
      { id: 'gg_bridget_mcnally', row: 3, x: 1575, y: 292, name: 'Bridget McNally', rel: 'Castleblayney · Great-GM', branch: 'maternal', up: 3, down: 0, named: true, deceased: true, note: 'CONFIRMED (100% via GRO Ireland Birth PDF cibi-1625265 & MyHeritage): Maternal Great-Grandmother · 2nd wife of Thomas McCabe (Sr.); mother of Thomas McCabe (1917–2002) in Aghnafarcan, Castleblayney, Co. Monaghan' },
      { id: 'gg_antoinette', row: 3, x: 1805, y: 292, name: 'Antoinette Iskandar Hreiz', rel: 'أنطوانيت حريز · Zahlé', branch: 'paternal', up: 4, down: 1, named: true, note: 'CONFIRMED (100% via Mar Mikhael, Zahlé Nofous): Registered in Mar Mikhael, Zahlé as أنطوانيت حريز (Father: اسكندر حريز / Iskandar Hreiz, Mother: جميلة بلان / Jamileh Ballan; married Joseph Hreiz, mother of Antoine Joseph Hreiz in Mar Mikhael), bridging Zahlé and Baalbek.' },
      { id: 'gg_toufic_sr', row: 3, x: 2045, y: 292, name: 'Toufic Iskandar Hreiz', rel: 'توفيق إسكندر حريز · Great-GF', branch: 'paternal', up: 3, down: 0, named: true, deceased: true, note: 'CONFIRMED (100%): Paternal Great-Grandfather (son of Iskandar Hreiz & Jameele Ballan; husband of Lucille Fouad Arbid; father of Fredy, Joyce & Beauty Hariz) · Al-Barraniyeh, Baalbek & Zahlé Melkite/Christian Hreiz line' },
      { id: 'gg_lucille', row: 3, x: 2280, y: 292, name: 'Lucille Fouad Arbid', rel: 'لوسيل فؤاد عربيد · Great-GM', branch: 'paternal', up: 3, down: 0, named: true, deceased: true, note: 'CONFIRMED (100%): Paternal Great-Grandmother · Daughter of Fouad Arbid & Wadi3a Fakhry · Recorded in Al-Barraniyeh, Baalbek Nofous as لوسيا عربيد (Lucia/Lucille Arbid), mother of Fredy & Joyce Hariz (and likely mtDNA U1a1 source if Carine descends from Joyce/Beauty)' },
      { id: 'gg_antoine', row: 3, x: 2510, y: 292, name: 'Antoine Daimsis', rel: 'أنطوان دمسيس · Great-GF', branch: 'paternal', up: 3, down: 0, named: true, deceased: true, note: 'CONFIRMED (100% via Baalbek Nofous): Paternal Great-Grandfather (Antonios / Antoine Daimsis) · Husband of Victoria Kyriakos; father of Mosca, Stephanos A. & Frazia Daimsis · Hellenic Greek Orthodox (Lesbos / Aegean)' },
      { id: 'gg_victoria', row: 3, x: 2735, y: 292, name: 'Victoria Kyriakos', rel: 'فيكتوريا كيرياكوس · Great-GM', branch: 'paternal', up: 3, down: 0, named: true, deceased: true, note: 'CONFIRMED (100% via Baalbek Nofous): Paternal Great-Grandmother (Βικτωρία Κυριάκου / Victoria Kyriakos) · Greek Orthodox surname common to Mersin (Cilicia), Cyprus, Lesbos & Syria' },

      // GEN +4 (y: 176)
      { id: 'g2_frederick_reid', row: 4, x: 235, y: 176, name: 'Frederick Reid', rel: '1857–1926 · Spitalfields', branch: 'maternal', up: 4, down: 0, named: true, deceased: true, note: 'CONFIRMED (100%): Maternal 2nd Great-Grandfather · Born ~1857 Spitalfields, London (Fish Cooper / Herring Curer) – died 22 Apr 1926 · Son of James Reid (1829) & Ellen Smith (1831); brother of Alice (1862), Arthur (1867) & James (1870)' },
      { id: 'g2_margaret_black', row: 4, x: 470, y: 176, name: 'Margaret Black', rel: '1866–1931 · Ayrshire · Photo', branch: 'maternal', up: 4, down: 0, named: true, deceased: true, photo: 'assets/ancestors/margaret-black-reid.jpg', note: 'CONFIRMED (100%): Maternal 2nd Great-Grandmother · Born 29 Jan 1866 Girvan, Ayrshire, Scotland – died 12 Oct 1931 (daughter of John O. Black & Jane McCormick; sister of Alexander Black b. 1882) — source of maternal Scottish chromosomes (chr6 & chr17).' },
      { id: 'g2_william_poole', row: 4, x: 740, y: 176, name: 'William Richard Poole', rel: '1871–1926 · Hackney · Photo', branch: 'maternal', up: 4, down: 0, named: true, deceased: true, photo: 'assets/ancestors/william-richard-poole.jpg', note: 'CONFIRMED (100%): Maternal 2nd Great-Grandfather · Born 14 Jul 1871 Kingsland, London (Wine Cellarman / Porter at distillers) · Married Frances Mary Johnson 24 Oct 1891 Hackney (1b/971) · Died 1926 Shoreditch' },
      { id: 'g2_frances_johnson', row: 4, x: 1010, y: 176, name: 'Frances Mary Johnson', rel: '1872–1941 · mtDNA H', branch: 'maternal', up: 4, down: 0, named: true, deceased: true, note: 'CONFIRMED (100%): Maternal 2nd Great-Grandmother · Born 18 Nov 1872 St Luke, London – died 1941 Surrey SE · Direct maternal-line mtDNA H carrier; daughter of Frederick Johnson (1851–1930) & Frances Mary Slater (b. 1853). Separate portrait not yet available (MyHeritage shares a group photo with William Richard Poole).' },
      { id: 'g2_patrick_mccabe', row: 4, x: 1355, y: 176, name: 'Patrick McCabe', rel: '1823–1906 · Co. Monaghan', branch: 'maternal', up: 4, down: 0, named: true, deceased: true, note: 'CONFIRMED (100% via MyHeritage): Maternal 2nd Great-Grandfather · Born 1823 in County Monaghan, Ireland – died 1906 (age ~83; partner MacDonald) · Father of Thomas McCabe (Sr.)' },
      { id: 'g2_iskandar', row: 4, x: 1625, y: 176, name: 'Iskandar Hreiz', rel: 'إسكندر حريز · Zahlé/Baalbek', branch: 'paternal', up: 4, down: 0, named: true, deceased: true, note: 'CONFIRMED (100%): Paternal 2nd Great-Grandfather · Father of Toufic Iskandar Hreiz & Antoinette Iskandar Hreiz · Registered in Mar Mikhael, Zahlé & Baalbek Melkite/Christian Hreiz clan (Y-DNA J-L26)' },
      { id: 'g2_ballan', row: 4, x: 1845, y: 176, name: 'Jameele Ballan', rel: 'جميلة بلان · Homs, Syria', branch: 'paternal', up: 4, down: 0, named: true, deceased: true, note: 'CONFIRMED (100%): From Homs, Syria (Greek Orthodox / Melkite Ballan clan, corresponding to the Homs 23andMe region) · Recorded in Mar Mikhael, Zahlé Nofous as wife of Iskandar Hreiz & mother of Antoinette (95% 2nd Great-GM; 5% Iskandar\'s mother)' },
      { id: 'g2_fouad', row: 4, x: 2055, y: 176, name: 'Fouad Arbid', rel: 'فؤاد عربيد · 2nd Great-GF', branch: 'paternal', up: 4, down: 0, named: true, deceased: true, note: 'CONFIRMED (100%): Paternal 2nd Great-Grandfather · Father of Lucille Fouad Arbid; husband of Wadi3a Fakhry · Baalbek / Mount Lebanon Christian Arbid line' },
      { id: 'g2_fakhry', row: 4, x: 2270, y: 176, name: 'Wadi3a Fakhry', rel: 'وديعة فخري · Bsharri/Baalbek', branch: 'paternal', up: 4, down: 0, named: true, deceased: true, note: 'CONFIRMED (100%): Paternal 2nd Great-Grandmother · Mother of Lucille Fouad Arbid · آل فخري (Fakhry) is a founding Maronite clan of Deir el-Ahmar (266 voters) & Bsharri, anchoring the Qadisha Valley & Kayrouz/Succar/Habchy cluster.' },
      { id: 'g2_stefanos', row: 4, x: 2510, y: 176, name: 'Stefanos Daimsis (?)', rel: 'Στέφανος · 85% Naming', branch: 'paternal', up: 4, down: 0, named: true, deceased: true, note: 'PROBABLE 2nd Great-Grandfather (85%): Probable father of Antoine Daimsis under Greek Orthodox naming tradition (eldest son Stephanos A. Daimsis named after paternal grandfather) · Lesbos / Eastern Aegean' },
      { id: 'g2_kyriakos', row: 4, x: 2735, y: 176, name: 'Kyriakos (Mersin/Aegean)', rel: 'Κυριάκος · Cilicia / Syria', branch: 'paternal', up: 4, down: 0, named: false, note: 'Parents of Victoria Kyriakos · Mersin (Cilicia) / Cyprus / Aegean Greek & Syrian Antiochian Orthodox ancestors who evacuated to Beirut c. 1921–22' },

      // GEN +5 (y: 62 — documented chain back to 1702)
      { id: 'g3_reid_suffolk', row: 5, x: 215, y: 62, name: 'James Reid & Ellen Smith', rel: '1829–1902 · Suffolk → 1756', branch: 'maternal', up: 5, down: 0, named: true, deceased: true, note: '3rd–6th Great-Grandparents (Suffolk BT verified): James Reid (6 Jul 1829 Bedfield – 1902) × Eleanor "Ellen" Smith ← 4x GGP George Reid (bap. 30 Mar 1800 Bedfield, brother of James Read 1798 → uncle of Det.-Insp. George Read 1832–1919, 100% 1C5R) × Amelia Riches (1801–1866 Worlingworth) ← 5x GGP James Read (b. ~1760) × Mary Ellet/Elliot (m. 11 Nov 1795 Bedfield) & Master Carpenter Thomas Riches (bap. 11 Dec 1764 Burgate; m. Ann Wright 1797) ← 6x GGP Thomas Riches (~1733 Wortham) × Susannah Thurlow (m. 11 Apr 1756 Wortham, 90%).' },
      { id: 'g3_black_scot', row: 5, x: 490, y: 62, name: 'John O. Black & Jane McCormick', rel: '~1843–1901+ · Girvan → 1801', branch: 'maternal', up: 5, down: 0, named: true, deceased: true, note: '3rd–4th Great-Grandparents (Girvan, Ayrshire, Scotland): John O. Black (b. ~1843–44 Girvan, Cotton Weaver; Girvan 1851–1901 Censuses — 1930 Chirnside Find a Grave belongs to unrelated John Black b. 1852 Ayton) × Jane McCormick (m. 3 Apr 1865 Girvan) → Margaret Black (29 Jan 1866 Girvan – 1931) + 8 siblings ← 4x GGP Robert Black (b. ~1801–06) × Margaret (Dazell) McBride (b. ~1810–11 Ireland, 1851 Census; m. 25 Apr 1828 Girvan).' },
      { id: 'g3_poole_bull', row: 5, x: 785, y: 62, name: 'Ebenezer Poole & Ann Lydia Bull', rel: '1849–78 · Northants → 1756', branch: 'maternal', up: 5, down: 0, named: true, deceased: true, photo: 'assets/ancestors/ann-lydia-bull.jpg', note: '3rd–6th Great-Grandparents (1756–1893, primary-record verified): Ebenezer Poole (b. Jun 1849, bap. 19 May 1850 Clerkenwell – 1878 Woolwich) × Ann Lydia Bull (1848–1893, photo) ← 4x GGP William Poole (b. ~1814–16 Stanwick, Northamptonshire; 1851–1871 Censuses — replaces erroneous Bibury/Kempsford Glos link) × Mary Marchant (bap. 17 Mar 1815 Stanwick, dau. of Robert Marchant × Sarah; m. 11 May 1837 Stanwick 299p/7) & Thomas Griffiths Bull (1824–96) × Ann Eleanor Hale (1825–1914, photo) ← 5x–6x GGP Thomas Holdgate Bull (1790–1861) × Caroline Isabella Dewell (1795–1879) ← William Dewell (b. 17 Mar 1756 Clerkenwell) × Ann Lytham (b. 3 Sep 1759 Holborn).' },
      { id: 'g3_johnson_slater', row: 5, x: 1110, y: 62, name: 'Frederick Johnson & Frances Slater', rel: '1851–1930 · mtDNA H → 1725', branch: 'maternal', up: 5, down: 0, named: true, deceased: true, photo: 'assets/ancestors/john-james-johnston.jpg', note: '3rd–8th Great-Grandparents (1725–1930, unbroken mtDNA H): Frederick Johnson (1851–1930) × Frances Mary Slater (b. 1853) ← John "James" Johnston (1804 Stow – 1866 Islington, The Times compositor, photo) × Susan Bunyan (1807–1870) & George Slater (1826–1898) × Sarah Taylor (1824) ← Laing Johnston (1773–1858, son of John Johnston b. 27 Apr 1739 Traquair, Peeblesshire × Isobel Laing) × Ann Howell (m. 21 Sep 1800) & Edward John Slater (1801–1885) × Sarah Lane (1801–1854) ← Edward John Slater Sr. (1775–1847, son of William Slater 1750–1821 × Sarah Williams 1751–1817 ← Benjamin Slater 1725–1817) × Sarah Martin (1780–1841, earliest documented mtDNA H ancestor).' },
      { id: 'g3_golden', row: 5, x: 1385, y: 62, name: 'Thomas Golden', rel: 'b. ~1821 · Roscommon', branch: 'maternal', up: 4, down: 1, named: true, deceased: true, note: 'Father of Mary Woods (1866–1901, 1st wife of Thomas McCabe Sr.) · Ancestor of Thomas McCabe (1917)\'s 8 Mullaghrafferty / Stamford CT / Lynn MA half-siblings (incl. William Duggan, 227 cM).' },
      { id: 'g3_hreiz_root', row: 5, x: 1735, y: 62, name: 'Zahlé & Baalbek Hreiz Clan', rel: 'حريز · Mar Mikhael & Al-Barbarah', branch: 'paternal', up: 5, down: 0, named: false, note: 'Melkite Greek Catholic & Christian Hreiz (حريز) ancestral clan across Mar Mikhael (64 voters) & Haouch El-Oumara (15), Zahlé + Al-Barraniyeh (6) & Al-Barbarah (8, incl. elder Iskandar → Beauty, Jean, Salim & Victoria Hreiz), Baalbek · Y-DNA J-L26' },
      { id: 'g3_bsharri_root', row: 5, x: 2270, y: 62, name: 'Bsharri & Deir el-Ahmar Clans', rel: 'Fakhry · Kayrouz · Succar', branch: 'paternal', up: 5, down: 0, named: false, note: 'Founding North Lebanon Qadisha Valley / Deir el-Ahmar Maronite clans (Fakhry [266 voters], Kayrouz, Succar, Habchy, Haddad Abed — connecting 2nd Great-GM Wadi3a Fakhry to Silvia Haddad Abed 99 cM & Yara Succar 52 cM)' }
    ],
    edges: [
      ['you', 'mom'], ['you', 'dad'],
      ['melissa', 'mom'], ['melissa', 'dad'],
      ['mom', 'mgm'], ['mom', 'mgf'],
      ['dad', 'pgf'], ['dad', 'pgm'],
      ['patrick', 'pgf'], ['patrick', 'pgm'],
      ['patrick_son', 'patrick'],
      ['cynthia_daniel', 'pgf'],
      ['esmeralda_barakhsh', 'gu_beauty'],
      ['antoine_j_hreiz', 'gg_antoinette'],
      ['mgm', 'gg_james_reid'], ['mgm', 'gg_louisa_poole'],
      ['gu_julie', 'gg_james_reid'], ['gu_julie', 'gg_louisa_poole'], ['gu_julie', 'julie'], ['julie', 'kirsty'],
      ['gu_chap', 'gg_james_reid'], ['gu_chap', 'gg_louisa_poole'], ['gu_chap', 'c1r_chap'], ['c1r_chap', 'jchap'],
      ['gg_james_reid', 'half_uncle_m'], ['half_uncle_m', 'david'],
      ['gg_charles_reid', 'g2_frederick_reid'], ['gg_charles_reid', 'g2_margaret_black'], ['gu_ada_reid', 'gg_charles_reid'],
      ['gg_james_reid', 'g2_frederick_reid'], ['gg_james_reid', 'g2_margaret_black'],
      ['g2_frederick_reid', 'g3_reid_suffolk'], ['g2_margaret_black', 'g3_black_scot'],
      ['gg_louisa_poole', 'g2_william_poole'], ['gg_louisa_poole', 'g2_frances_johnson'],
      ['gg_henry_poole', 'g2_william_poole'], ['gg_henry_poole', 'g2_frances_johnson'],
      ['g2_william_poole', 'g3_poole_bull'], ['g2_frances_johnson', 'g3_johnson_slater'],
      ['mgf', 'gg_thomas_sr'], ['mgf', 'gg_bridget_mcnally'],
      ['hgu_will', 'gg_thomas_sr'], ['hgu_will', 'gg_mary_woods'], ['hgu_will', 'william'],
      ['hgu_peter', 'gg_thomas_sr'], ['hgu_peter', 'gg_mary_woods'], ['gg_mary_woods', 'g3_golden'],
      ['hgu_peter', 'edmund_mccabe'], ['hgu_peter', 'scott'],
      ['gg_thomas_sr', 'g2_patrick_mccabe'],
      ['pgf', 'gg_toufic_sr'], ['pgf', 'gg_lucille'],
      ['gu_carine', 'gg_toufic_sr'], ['gu_carine', 'gg_lucille'], ['gu_carine', 'carine'],
      ['gu_beauty', 'gg_toufic_sr'], ['gu_beauty', 'gg_lucille'], ['gu_beauty', 'carine'],
      ['gu_elie', 'gg_lucille'],
      ['pgm', 'gg_antoine'], ['pgm', 'gg_victoria'],
      ['gu_stephanos', 'gg_antoine'], ['gu_stephanos', 'gg_victoria'], ['anthony_daimsis', 'gu_stephanos'],
      ['gu_frazia', 'gg_antoine'], ['gu_frazia', 'gg_victoria'],
      ['gg_toufic_sr', 'g2_iskandar'], ['gg_toufic_sr', 'g2_ballan'],
      ['gg_antoinette', 'g2_iskandar'], ['gg_antoinette', 'g2_ballan'],
      ['g2_iskandar', 'g3_hreiz_root'], ['g2_iskandar', 'rg'], ['g2_iskandar', 'ziad'],
      ['gg_lucille', 'g2_fouad'], ['gg_lucille', 'g2_fakhry'],
      ['g2_fakhry', 'g3_bsharri_root'], ['g3_bsharri_root', 'silvia'], ['g3_bsharri_root', 'yara'],
      ['gg_antoine', 'g2_stefanos'], ['gg_victoria', 'g2_kyriakos']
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
