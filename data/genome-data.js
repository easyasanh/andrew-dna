// Complete structured 23andMe dataset for Andrew Hariz
// Note: If publishing to a public GitHub repository, you may want to remove or
// anonymize the `realName` fields of living relatives in FAMILY_TREES below.

export const SUMMARY_META = {
  subject: 'Andrew Hariz',
  reportDate: '2026-12-28',
  maternalHaplogroup: {
    id: 'H',
    title: 'Maternal Haplogroup H',
    origin: 'Western Eurasia & Europe',
    summary: 'The most common maternal lineage in Europe (~40% of Europeans), originating in Southwest Asia ~20,000–25,000 years ago before expanding across Europe after the Last Glacial Maximum.'
  },
  paternalHaplogroup: {
    id: 'J-L26',
    title: 'Paternal Haplogroup J-L26',
    origin: 'Fertile Crescent & Levant',
    summary: 'A major branch of haplogroup J2 (J2a1), strongly associated with the ancient Levant, Anatolia, and Eastern Mediterranean — carried by early Neolithic farmers and maritime traders across the Mediterranean basin.'
  },
  neanderthal: {
    fewerThanPct: 98,
    percentile: 2,
    summary: 'Fewer Neanderthal variants than 98% of 23andMe customers — placing you in the bottom 2% globally.'
  }
};

export const POPULATION_COLORS = {
  'Irish': '#10b981',
  'English': '#2563eb',
  'Scottish': '#0891b2',
  'Broadly British & Irish': '#60a5fa',
  'Levantine': '#d97706',
  'Cypriot': '#ea580c',
  'Broadly Western Asian & North African': '#f59e0b',
  'Bulgarian, Moldovan & Romanian': '#db2777',
  'Albanian & Macedonian': '#9333ea',
  'Broadly Greek & Balkan': '#c026d3',
  'Maltese': '#dc2626',
  'Southern Italian': '#e11d48',
  'Portuguese & Galician': '#0d9488',
  'Slovenian': '#6366f1',
  'Broadly Central & Eastern European': '#7c3aed',
  'Broadly European': '#64748b'
};

export const ANCESTRY_HIERARCHY = [
  {
    group: 'European',
    pct: 57.7,
    color: '#2563eb',
    subgroups: [
      {
        name: 'British & Irish',
        pct: 51.7,
        leaves: [
          { name: 'Irish', pct: 24.3, color: '#10b981' },
          { name: 'English', pct: 23.0, color: '#2563eb' },
          { name: 'Scottish', pct: 4.4, color: '#0891b2' }
        ]
      },
      {
        name: 'Greek & Balkan',
        pct: 3.9,
        leaves: [
          { name: 'Bulgarian, Moldovan & Romanian', pct: 2.4, color: '#db2777' },
          { name: 'Albanian & Macedonian', pct: 1.5, color: '#9333ea' }
        ]
      },
      {
        name: 'Italian & Maltese',
        pct: 1.1,
        leaves: [
          { name: 'Southern Italian', pct: 0.8, color: '#e11d48' },
          { name: 'Maltese', pct: 0.3, color: '#dc2626' }
        ]
      },
      {
        name: 'Spanish & Portuguese',
        pct: 0.6,
        leaves: [
          { name: 'Portuguese & Galician', pct: 0.6, color: '#0d9488' }
        ]
      },
      {
        name: 'Central & Eastern European',
        pct: 0.4,
        leaves: [
          { name: 'Slovenian', pct: 0.4, color: '#6366f1' }
        ]
      }
    ]
  },
  {
    group: 'Western Asian & North African',
    pct: 42.3,
    color: '#d97706',
    subgroups: [
      {
        name: 'Arab, Egyptian & Levantine',
        pct: 37.4,
        leaves: [
          { name: 'Levantine', pct: 37.4, color: '#d97706' }
        ]
      },
      {
        name: 'Northern West Asian',
        pct: 4.9,
        leaves: [
          { name: 'Cypriot', pct: 4.9, color: '#ea580c' }
        ]
      }
    ]
  }
];

// Exact leaf-level chromosome painting coordinates (in base pairs) from 23andMe CSV.
// Normalized into `maternal` (British & Irish Isles, verified via 100% English chrX)
// and `paternal` (Eastern Mediterranean, Levantine & Balkan tapestry).
export const CHROMOSOMES = [
  {
    id: '1', length: 249250621, centromere: 125000000,
    maternal: [
      { start: 752721, end: 249222527, pop: 'English' }
    ],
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
  {
    id: '2', length: 243199373, centromere: 93300000,
    maternal: [{ start: 11944, end: 243041411, pop: 'Irish' }],
    paternal: [{ start: 11944, end: 243041411, pop: 'Levantine' }]
  },
  {
    id: '3', length: 198022430, centromere: 91000000,
    maternal: [
      { start: 66206, end: 56566061, pop: 'Irish' },
      { start: 56566061, end: 197840413, pop: 'English' }
    ],
    paternal: [
      { start: 66206, end: 68524270, pop: 'Levantine' },
      { start: 68524270, end: 70039781, pop: 'Broadly Greek & Balkan' },
      { start: 70039781, end: 111725144, pop: 'Albanian & Macedonian' },
      { start: 111725144, end: 116822552, pop: 'Broadly Greek & Balkan' },
      { start: 116822552, end: 140251501, pop: 'Broadly European' },
      { start: 140251501, end: 197840413, pop: 'Levantine' }
    ]
  },
  {
    id: '4', length: 191154276, centromere: 50400000,
    maternal: [{ start: 73071, end: 190915650, pop: 'English' }],
    paternal: [{ start: 73071, end: 190915650, pop: 'Levantine' }]
  },
  {
    id: '5', length: 180915260, centromere: 48400000,
    maternal: [{ start: 14782, end: 180696860, pop: 'English' }],
    paternal: [{ start: 14782, end: 180696860, pop: 'Levantine' }]
  },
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
    maternal: [
      { start: 43748, end: 144804245, pop: 'English' },
      { start: 144804245, end: 159124173, pop: 'Broadly British & Irish' }
    ],
    paternal: [
      { start: 43748, end: 98579919, pop: 'Levantine' },
      { start: 98579919, end: 133164792, pop: 'Cypriot' },
      { start: 133164792, end: 159124173, pop: 'Levantine' }
    ]
  },
  {
    id: '8', length: 146364022, centromere: 45600000,
    maternal: [{ start: 170692, end: 146292681, pop: 'Irish' }],
    paternal: [
      { start: 170692, end: 5372378, pop: 'Levantine' },
      { start: 5372378, end: 56852496, pop: 'Broadly European' },
      { start: 56852496, end: 146292681, pop: 'Levantine' }
    ]
  },
  {
    id: '9', length: 141213431, centromere: 49000000,
    maternal: [{ start: 126903, end: 141068637, pop: 'Irish' }],
    paternal: [{ start: 126903, end: 141068637, pop: 'Levantine' }]
  },
  {
    id: '10', length: 135534747, centromere: 40200000,
    maternal: [{ start: 131716, end: 135434303, pop: 'Irish' }],
    paternal: [
      { start: 131716, end: 127934162, pop: 'Cypriot' },
      { start: 127934162, end: 135434303, pop: 'Maltese' }
    ]
  },
  {
    id: '11', length: 135006516, centromere: 53700000,
    maternal: [{ start: 198986, end: 134945120, pop: 'Irish' }],
    paternal: [{ start: 198986, end: 134945120, pop: 'Levantine' }]
  },
  {
    id: '12', length: 133851895, centromere: 35800000,
    maternal: [{ start: 190980, end: 133801770, pop: 'English' }],
    paternal: [{ start: 190980, end: 133801770, pop: 'Levantine' }]
  },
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
  {
    id: '14', length: 107349540, centromere: 17600000,
    maternal: [{ start: 19108923, end: 107282024, pop: 'Irish' }],
    paternal: [{ start: 19108923, end: 107282024, pop: 'Levantine' }]
  },
  {
    id: '15', length: 102531392, centromere: 19000000,
    maternal: [{ start: 20878067, end: 102398631, pop: 'Irish' }],
    paternal: [{ start: 20878067, end: 102398631, pop: 'Levantine' }]
  },
  {
    id: '16', length: 90354753, centromere: 36600000,
    maternal: [{ start: 89659, end: 90153346, pop: 'English' }],
    paternal: [{ start: 89659, end: 90153346, pop: 'Levantine' }]
  },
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
  {
    id: '19', length: 59128983, centromere: 26500000,
    maternal: [{ start: 247265, end: 59097933, pop: 'Irish' }],
    paternal: [{ start: 247265, end: 59097933, pop: 'Levantine' }]
  },
  {
    id: '20', length: 63025520, centromere: 27500000,
    maternal: [{ start: 61098, end: 62960292, pop: 'Irish' }],
    paternal: [
      { start: 61098, end: 48917251, pop: 'Levantine' },
      { start: 48917251, end: 62960292, pop: 'Albanian & Macedonian' }
    ]
  },
  {
    id: '21', length: 48129895, centromere: 13200000,
    maternal: [{ start: 14359894, end: 48099610, pop: 'Irish' }],
    paternal: [{ start: 14359894, end: 48099610, pop: 'Levantine' }]
  },
  {
    id: '22', length: 51304566, centromere: 14700000,
    maternal: [{ start: 17901683, end: 51214796, pop: 'Irish' }],
    paternal: [{ start: 17901683, end: 51214796, pop: 'Levantine' }]
  },
  {
    id: 'X', length: 155270560, centromere: 60600000,
    maternal: [{ start: 2700157, end: 154854338, pop: 'English' }],
    paternal: []
  }
];

export const ATLAS_REGIONS = [
  {
    id: 'levant', name: 'Levantine', group: 'Western Asian & North African', pct: 37.4,
    x: 682, y: 344, color: '#d97706', strand: 'Paternal',
    chrs: ['chr2', 'chr4', 'chr5', 'chr9', 'chr11', 'chr12', 'chr14', 'chr15', 'chr16', 'chr19', 'chr21', 'chr22', '+9 mosaic'],
    story: 'Your single largest ancestral component (37.4%). Twelve of your paternal autosomes are painted 100% Levantine end-to-end, anchored by paternal haplogroup J-L26.'
  },
  {
    id: 'ireland', name: 'Irish', group: 'European · British & Irish', pct: 24.3,
    x: 118, y: 148, color: '#10b981', strand: 'Maternal',
    chrs: ['chr2', 'chr3', 'chr8', 'chr9', 'chr10', 'chr11', 'chr13', 'chr14', 'chr15', 'chr18', 'chr19', 'chr20', 'chr21', 'chr22'],
    story: 'Accounts for nearly a quarter of your genome (24.3%), spanning 13 full maternal chromosomes plus the p-arm of chr3.'
  },
  {
    id: 'england', name: 'English', group: 'European · British & Irish', pct: 23.0,
    x: 178, y: 162, color: '#2563eb', strand: 'Maternal',
    chrs: ['chr1', 'chr3', 'chr4', 'chr5', 'chr7', 'chr12', 'chr16', 'chrX'],
    story: 'Makes up 23.0% of your ancestry—including 100% of your maternal X chromosome and the entire maternal copy of your largest chromosome (chr1).'
  },
  {
    id: 'cyprus', name: 'Cypriot', group: 'Western Asian & North African', pct: 4.9,
    x: 604, y: 320, color: '#ea580c', strand: 'Paternal',
    chrs: ['chr1', 'chr7', 'chr10', 'chr18'],
    story: 'Your Northern West Asian signature (4.9%). Covers almost the entire paternal copy of chromosome 10 (127.8 Mb), plus prominent blocks on chr1 and chr7.'
  },
  {
    id: 'scotland', name: 'Scottish', group: 'European · British & Irish', pct: 4.4,
    x: 162, y: 98, color: '#0891b2', strand: 'Maternal',
    chrs: ['chr6', 'chr17'],
    story: 'Appears with remarkable clarity as the complete maternal copies of chromosomes 6 and 17.'
  },
  {
    id: 'balkans-east', name: 'Bulgarian, Moldovan & Romanian', group: 'European · Greek & Balkan', pct: 2.4,
    x: 472, y: 212, color: '#db2777', strand: 'Paternal',
    chrs: ['chr1', 'chr6'],
    story: 'Eastern Balkan ancestry embedded on your paternal strand—most notably an 82.7 Mb block across the middle of chr1 and a 42.2 Mb block on chr6.'
  },
  {
    id: 'balkans-west', name: 'Albanian & Macedonian', group: 'European · Greek & Balkan', pct: 1.5,
    x: 422, y: 256, color: '#9333ea', strand: 'Paternal',
    chrs: ['chr3', 'chr20'],
    story: 'Western Balkan ancestry on your paternal chromatid: 41.7 Mb across the centromere of chr3 and 14.0 Mb on the q-arm of chr20.'
  },
  {
    id: 'italy-malta', name: 'Southern Italian & Maltese', group: 'European · Italian & Maltese', pct: 1.1,
    x: 368, y: 318, color: '#dc2626', strand: 'Paternal',
    chrs: ['chr6', 'chr10'],
    story: '0.8% Southern Italian and 0.3% Maltese—appearing on chr6 and the tip of chr10 alongside your Levantine and Cypriot blocks.'
  },
  {
    id: 'iberia', name: 'Portuguese & Galician', group: 'European · Spanish & Portuguese', pct: 0.6,
    x: 124, y: 282, color: '#0d9488', strand: 'Trace',
    chrs: ['Summary report'],
    story: '0.6% Iberian trace ancestry reported in your overall ancestry composition.'
  },
  {
    id: 'slovenia', name: 'Slovenian', group: 'European · Central & Eastern', pct: 0.4,
    x: 374, y: 204, color: '#6366f1', strand: 'Paternal',
    chrs: ['chr17'],
    story: '0.4% Central & Eastern European ancestry reflected on the paternal copy of chr17.'
  }
];

// All 45 reports (8 Wellness + 37 Traits) verbatim from Andrew's 4-page PDF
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

// Complete 5-generation 2025 & 2023 Family Tree graphs from 23andMe JSON
// Positioned by true biological generation row (row = up - down: +4 oldest at top, 0 your generation at bottom)
export const FAMILY_TREES = {
  '2025': {
    label: '2025 Computed Tree (v2.0.1 · Corrected McCabe Branch)',
    computed: '2025-04-24',
    width: 2120,
    height: 610,
    nodes: [
      // Row 0 (Your Generation: up - down = 0)
      { id: 'you', row: 0, x: 1075, y: 535, name: 'Andrew Hariz', rel: 'Self', branch: 'self', up: 0, down: 0, named: true, url: 'https://you.23andme.com/profile/85ddbf5a2ba625ae/', note: 'Anchor profile · 57.7% European · 42.3% WANA · Haplogroups H / J-L26' },
      { id: 'david', row: 0, x: 115, y: 535, name: 'David Hoskins', rel: 'Half 1st Cousin', branch: 'maternal', up: 2, down: 2, named: true, url: 'https://you.23andme.com/profile/e3bfa5329eb8b1b8/', note: 'Maternal DNA match via Joan Reid (2 up, 2 down · 1 shared grandparent)' },
      { id: 'kirsty', row: 0, x: 295, y: 535, name: 'Kirsty S', rel: '2nd Cousin', branch: 'maternal', up: 3, down: 3, named: true, url: 'https://you.23andme.com/profile/97ca829736ccf4fc/', note: 'Daughter of Julie S · Maternal Reid branch (3 up, 3 down · 2 shared ancestors)' },
      { id: 'jchap', row: 0, x: 475, y: 535, name: 'J Chapman', rel: '2nd Cousin', branch: 'maternal', up: 3, down: 3, named: true, url: 'https://you.23andme.com/profile/95cb2bb1ffa07d83/', note: 'Maternal Reid branch (3 up, 3 down · 2 shared ancestors)' },

      // Row +1 (Parents & Cousins 1R: up - down = 1)
      { id: 'half_uncle_m', row: 1, x: 115, y: 418, name: 'Half Uncle / Aunt', rel: 'Half Uncle / Aunt', branch: 'maternal', up: 2, down: 1, named: false, note: 'Child of Joan Reid & partner · Parent of David Hoskins' },
      { id: 'julie', row: 1, x: 295, y: 418, name: 'Julie S', rel: '1st Cousin 1R', branch: 'maternal', up: 3, down: 2, named: true, url: 'https://you.23andme.com/profile/839d7126e751b613/', note: 'Maternal Reid branch · Parent of Kirsty S (3 up, 2 down)' },
      { id: 'c1r_chap', row: 1, x: 475, y: 418, name: '1st Cousin 1R', rel: '1st Cousin 1R', branch: 'maternal', up: 3, down: 2, named: false, note: 'Inferred parent of J Chapman (Reid branch)' },
      { id: 'mom', row: 1, x: 745, y: 418, name: 'Caroline McCabe', rel: 'Mother', branch: 'maternal', up: 1, down: 0, named: true, note: 'Maternal lineage · Haplogroup H · British & Irish strand' },
      { id: 'william', row: 1, x: 1015, y: 418, name: 'William Duggan', rel: 'Half 1st Cousin 1R', branch: 'maternal', up: 3, down: 2, named: true, url: 'https://you.23andme.com/profile/b7a2e382227462c6/', note: 'Maternal McCabe branch · Via half-sibling of Thomas McCabe (3 up, 2 down)' },
      { id: 'scott', row: 1, x: 1190, y: 418, name: 'Scott Austin', rel: 'Half 2nd Cousin 1R', branch: 'maternal', up: 4, down: 3, named: true, url: 'https://you.23andme.com/profile/1823a6f39e751fc9/', note: 'Maternal McCabe branch · Via Thomas McCabe half-sibling line (4 up, 3 down)' },
      { id: 'dad', row: 1, x: 1410, y: 418, name: 'Toufic Hariz', rel: 'Father', branch: 'paternal', up: 1, down: 0, named: true, note: 'Paternal lineage · Haplogroup J-L26 · Levantine & Mediterranean strand' },
      { id: 'carine', row: 1, x: 1725, y: 418, name: 'Carine Wiersma', rel: '1st Cousin 1R', branch: 'paternal', up: 3, down: 2, named: true, url: 'https://you.23andme.com/profile/4c13138acdf90192/', note: 'Paternal Hariz branch (3 up, 2 down · 2 shared ancestors)' },
      { id: 'rg', row: 1, x: 1875, y: 418, name: 'R G', rel: 'Half 2nd Cousin 1R', branch: 'paternal', up: 4, down: 3, named: true, url: 'https://you.23andme.com/profile/78e3dceb00f65a56/', note: 'Paternal Hariz 2nd great-grandparent branch (4 up, 3 down)' },
      { id: 'ziad', row: 1, x: 2020, y: 418, name: 'Ziad Haddad', rel: 'Half 2nd Cousin 1R', branch: 'paternal', up: 4, down: 3, named: true, url: 'https://you.23andme.com/profile/dffceddd78c5907e/', note: 'Paternal Hariz 2nd great-grandparent branch (4 up, 3 down)' },

      // Row +2 (Grandparents, Great-Uncles/Aunts, Half 1C2R: up - down = 2)
      { id: 'gu_julie', row: 2, x: 295, y: 298, name: 'Great-Uncle / Aunt', rel: 'Great-Uncle / Aunt', branch: 'maternal', up: 3, down: 1, named: false, note: 'Sibling of Joan Reid · Parent of Julie S' },
      { id: 'gu_chap', row: 2, x: 475, y: 298, name: 'Great-Uncle / Aunt', rel: 'Great-Uncle / Aunt', branch: 'maternal', up: 3, down: 1, named: false, note: 'Sibling of Joan Reid · Grandparent of J Chapman' },
      { id: 'mgm', row: 2, x: 655, y: 298, name: 'Joan Reid', rel: 'Maternal Grandmother', branch: 'maternal', up: 2, down: 0, named: true, deceased: true, note: 'Deceased · Maternal grandmother (Reid line)' },
      { id: 'mgf', row: 2, x: 845, y: 298, name: 'Thomas McCabe', rel: 'Maternal Grandfather', branch: 'maternal', up: 2, down: 0, named: true, deceased: true, note: 'Deceased · Maternal grandfather (McCabe line)' },
      { id: 'hgu_will', row: 2, x: 1020, y: 298, name: 'Half Great-Uncle / Aunt', rel: 'Half Great-Uncle / Aunt', branch: 'maternal', up: 3, down: 1, named: false, note: 'Half-sibling of Thomas McCabe · Parent of William Duggan' },
      { id: 'h1c2r_scott', row: 2, x: 1190, y: 298, name: 'Half 1C2R', rel: 'Half 1st Cousin 2R', branch: 'maternal', up: 4, down: 2, named: false, note: 'McCabe branch · Inferred parent of Scott Austin' },
      { id: 'pgf', row: 2, x: 1365, y: 298, name: 'Fredy Hariz', rel: 'Paternal Grandfather', branch: 'paternal', up: 2, down: 0, named: true, deceased: true, note: 'Deceased · Paternal grandfather (Hariz line)' },
      { id: 'pgm', row: 2, x: 1555, y: 298, name: 'Mosca Daimsis', rel: 'Paternal Grandmother', branch: 'paternal', up: 2, down: 0, named: true, note: 'Paternal grandmother (Daimsis line)' },
      { id: 'gu_carine', row: 2, x: 1725, y: 298, name: 'Great-Uncle / Aunt', rel: 'Great-Uncle / Aunt', branch: 'paternal', up: 3, down: 1, named: false, note: 'Sibling of Fredy Hariz · Parent of Carine Wiersma' },
      { id: 'h1c2r_rg', row: 2, x: 1875, y: 298, name: 'Half 1C2R', rel: 'Half 1st Cousin 2R', branch: 'paternal', up: 4, down: 2, named: false, note: 'Inferred parent of R G (Hariz 2nd great-grandparent line)' },
      { id: 'h1c2r_ziad', row: 2, x: 2020, y: 298, name: 'Half 1C2R', rel: 'Half 1st Cousin 2R', branch: 'paternal', up: 4, down: 2, named: false, note: 'Inferred parent of Ziad Haddad (Hariz 2nd great-grandparent line)' },

      // Row +3 (Great-Grandparents & Half 2nd Great-Uncles: up - down = 3)
      { id: 'gg_reid', row: 3, x: 475, y: 178, name: 'Reid Great-GP', rel: 'Maternal Great-Grandparents', branch: 'maternal', up: 3, down: 0, named: false, note: 'Parents of Joan Reid · Ancestors of Julie S, Kirsty S & J Chapman' },
      { id: 'gg_mccabe', row: 3, x: 925, y: 178, name: 'McCabe Great-GP', rel: 'Maternal Great-Grandparents', branch: 'maternal', up: 3, down: 0, named: false, note: 'Parents of Thomas McCabe · Shared ancestor of William Duggan' },
      { id: 'h2gu_scott', row: 3, x: 1190, y: 178, name: 'Half 2nd Great-Uncle', rel: 'Half 2nd Great-Uncle', branch: 'maternal', up: 4, down: 1, named: false, note: 'McCabe branch · Ancestor of Scott Austin' },
      { id: 'gg_hariz_a', row: 3, x: 1470, y: 178, name: 'Hariz Great-GP', rel: 'Paternal Great-Grandparents', branch: 'paternal', up: 3, down: 0, named: false, note: 'Parents of Fredy Hariz · Ancestors of Carine Wiersma' },
      { id: 'gg_pgm_a', row: 3, x: 1650, y: 178, name: 'Daimsis Great-GP', rel: 'Paternal Great-Grandparents', branch: 'paternal', up: 3, down: 0, named: false, note: 'Parents of Mosca Daimsis' },
      { id: 'h2gu_hariz', row: 3, x: 1945, y: 178, name: 'Half 2nd Great-Uncle', rel: 'Half 2nd Great-Uncle', branch: 'paternal', up: 4, down: 1, named: false, note: 'Half-sibling of Hariz Great-Grandparent · Ancestor of R G & Ziad Haddad' },

      // Row +4 (2nd Great-Grandparents: up - down = 4)
      { id: 'g2_mccabe', row: 4, x: 1055, y: 65, name: '2nd Great-GP (McCabe)', rel: 'Maternal 2nd Great-Grandparent', branch: 'maternal', up: 4, down: 0, named: false, note: 'Oldest shared ancestor on McCabe line · Connects Thomas McCabe & Scott Austin' },
      { id: 'g2_hariz', row: 4, x: 1705, y: 65, name: '2nd Great-GP (Hariz)', rel: 'Paternal 2nd Great-Grandparent', branch: 'paternal', up: 4, down: 0, named: false, note: 'Oldest shared ancestor on Hariz line · Connects Fredy Hariz, R G & Ziad Haddad' }
    ],
    edges: [
      // Core direct pedigree (bottom-up: child -> parent)
      ['you', 'mom'], ['you', 'dad'],
      ['mom', 'mgm'], ['mom', 'mgf'],
      ['dad', 'pgf'], ['dad', 'pgm'],
      ['mgm', 'gg_reid'], ['mgf', 'gg_mccabe'],
      ['pgf', 'gg_hariz_a'], ['pgm', 'gg_pgm_a'],
      ['gg_mccabe', 'g2_mccabe'], ['gg_hariz_a', 'g2_hariz'],

      // Maternal DNA match descent branches (Reid & McCabe)
      ['mgm', 'half_uncle_m'], ['half_uncle_m', 'david'],
      ['gg_reid', 'gu_julie'], ['gu_julie', 'julie'], ['julie', 'kirsty'],
      ['gg_reid', 'gu_chap'], ['gu_chap', 'c1r_chap'], ['c1r_chap', 'jchap'],
      ['gg_mccabe', 'hgu_will'], ['hgu_will', 'william'],
      ['g2_mccabe', 'h2gu_scott'], ['h2gu_scott', 'h1c2r_scott'], ['h1c2r_scott', 'scott'],

      // Paternal DNA match descent branches (Hariz)
      ['gg_hariz_a', 'gu_carine'], ['gu_carine', 'carine'],
      ['g2_hariz', 'h2gu_hariz'], ['h2gu_hariz', 'h1c2r_rg'], ['h1c2r_rg', 'rg'],
      ['h2gu_hariz', 'h1c2r_ziad'], ['h1c2r_ziad', 'ziad']
    ]
  },
  '2023': {
    label: '2023 Computed Tree (v1.7.3)',
    computed: '2023-09-27',
    width: 2020,
    height: 610,
    nodes: [
      // Row 0
      { id: 'you', row: 0, x: 960, y: 535, name: 'Andrew Hariz', rel: 'Self', branch: 'self', up: 0, down: 0, named: true, url: 'https://you.23andme.com/profile/85ddbf5a2ba625ae/', note: '2023 computed tree snapshot (v1.7.3)' },
      { id: 'kirsty', row: 0, x: 130, y: 535, name: 'Kirsty S', rel: '2nd Cousin', branch: 'maternal', up: 3, down: 3, named: true, url: 'https://you.23andme.com/profile/97ca829736ccf4fc/', note: 'Daughter of Julie S (3 up, 3 down)' },
      { id: 'david', row: 0, x: 325, y: 535, name: 'David Hoskins', rel: '2nd Cousin (2023)', branch: 'maternal', up: 3, down: 3, named: true, url: 'https://you.23andme.com/profile/e3bfa5329eb8b1b8/', note: 'Placed as 2nd Cousin in 2023; refined to Half 1st Cousin in 2025' },
      { id: 'jchap', row: 0, x: 520, y: 535, name: 'J Chapman', rel: '2nd Cousin', branch: 'maternal', up: 3, down: 3, named: true, url: 'https://you.23andme.com/profile/95cb2bb1ffa07d83/', note: 'Consistent across 2023 and 2025 (3 up, 3 down)' },
      { id: 'yara', row: 0, x: 1900, y: 535, name: 'Yara Succar', rel: '3rd Cousin', branch: 'paternal', up: 4, down: 4, named: true, url: 'https://you.23andme.com/profile/166663b1ae994d05/', note: 'Present in 2023 snapshot · Paternal branch (4 up, 4 down)' },

      // Row +1
      { id: 'julie', row: 1, x: 130, y: 418, name: 'Julie S', rel: '1st Cousin 1R', branch: 'maternal', up: 3, down: 2, named: true, url: 'https://you.23andme.com/profile/839d7126e751b613/', note: 'Parent of Kirsty S (3 up, 2 down)' },
      { id: 'c1r_david', row: 1, x: 325, y: 418, name: '1st Cousin 1R', rel: '1st Cousin 1R', branch: 'maternal', up: 3, down: 2, named: false, note: 'Inferred parent of David Hoskins in 2023 model' },
      { id: 'c1r_chap', row: 1, x: 520, y: 418, name: '1st Cousin 1R', rel: '1st Cousin 1R', branch: 'maternal', up: 3, down: 2, named: false, note: 'Inferred parent of J Chapman' },
      { id: 'mom', row: 1, x: 790, y: 418, name: 'Caroline McCabe', rel: 'Mother', branch: 'maternal', up: 1, down: 0, named: true, note: 'Maternal branch' },
      { id: 'dad', row: 1, x: 1130, y: 418, name: 'Toufic Hariz', rel: 'Father', branch: 'paternal', up: 1, down: 0, named: true, note: 'Paternal branch' },
      { id: 'william', row: 1, x: 1470, y: 418, name: 'William Duggan', rel: '2nd Cousin 1R', branch: 'maternal', up: 4, down: 3, named: true, url: 'https://you.23andme.com/profile/b7a2e382227462c6/', note: 'Placed on maternal side in 2023; moved to paternal side in 2025' },
      { id: 'carine', row: 1, x: 1690, y: 418, name: 'Carine Wiersma', rel: '1st Cousin 1R', branch: 'paternal', up: 3, down: 2, named: true, url: 'https://you.23andme.com/profile/4c13138acdf90192/', note: 'Paternal Hariz branch (3 up, 2 down)' },
      { id: 'c2r1_yara', row: 1, x: 1900, y: 418, name: '2nd Cousin 1R', rel: '2nd Cousin 1R', branch: 'paternal', up: 4, down: 3, named: false, note: 'Inferred parent of Yara Succar' },

      // Row +2
      { id: 'gu_julie', row: 2, x: 130, y: 298, name: 'Great-Uncle / Aunt', rel: 'Great-Uncle / Aunt', branch: 'maternal', up: 3, down: 1, named: false, note: 'Parent of Julie S' },
      { id: 'gu_david', row: 2, x: 325, y: 298, name: 'Great-Uncle / Aunt', rel: 'Great-Uncle / Aunt', branch: 'maternal', up: 3, down: 1, named: false, note: 'Grandparent of David Hoskins in 2023 model' },
      { id: 'gu_chap', row: 2, x: 520, y: 298, name: 'Great-Uncle / Aunt', rel: 'Great-Uncle / Aunt', branch: 'maternal', up: 3, down: 1, named: false, note: 'Grandparent of J Chapman' },
      { id: 'mgm', row: 2, x: 710, y: 298, name: 'Joan Reid', rel: 'Maternal Grandmother', branch: 'maternal', up: 2, down: 0, named: true, deceased: true, note: 'Maternal grandmother' },
      { id: 'mgf', row: 2, x: 900, y: 298, name: 'Thomas McCabe', rel: 'Maternal Grandfather', branch: 'maternal', up: 2, down: 0, named: true, deceased: true, note: 'Maternal grandfather' },
      { id: 'pgf', row: 2, x: 1090, y: 298, name: 'Fredy Hariz', rel: 'Paternal Grandfather', branch: 'paternal', up: 2, down: 0, named: true, deceased: true, note: 'Paternal grandfather' },
      { id: 'pgm', row: 2, x: 1280, y: 298, name: 'Mosca Daimsis', rel: 'Paternal Grandmother', branch: 'paternal', up: 2, down: 0, named: true, note: 'Paternal grandmother (Daimsis line)' },
      { id: 'c1r2_will', row: 2, x: 1470, y: 298, name: '1st Cousin 2R', rel: '1st Cousin 2R', branch: 'maternal', up: 4, down: 2, named: false, note: 'Inferred parent of William Duggan (2023)' },
      { id: 'gu_carine', row: 2, x: 1690, y: 298, name: 'Great-Uncle / Aunt', rel: 'Great-Uncle / Aunt', branch: 'paternal', up: 3, down: 1, named: false, note: 'Parent of Carine Wiersma' },
      { id: 'c1r2_yara', row: 2, x: 1900, y: 298, name: '1st Cousin 2R', rel: '1st Cousin 2R', branch: 'paternal', up: 4, down: 2, named: false, note: 'Grandparent of Yara Succar' },

      // Row +3
      { id: 'gg_reid', row: 3, x: 420, y: 178, name: 'Reid Great-GP', rel: 'Maternal Great-Grandparents', branch: 'maternal', up: 3, down: 0, named: false, note: 'Shared by Julie S, Kirsty S, David Hoskins & J Chapman (2023)' },
      { id: 'gg_mccabe', row: 3, x: 900, y: 178, name: 'McCabe Great-GP', rel: 'Maternal Great-Grandparents', branch: 'maternal', up: 3, down: 0, named: false, note: 'Parents of Thomas McCabe' },
      { id: 'gg_hariz', row: 3, x: 1230, y: 178, name: 'Hariz Great-GP', rel: 'Paternal Great-Grandparents', branch: 'paternal', up: 3, down: 0, named: false, note: 'Shared by Fredy Hariz & Carine Wiersma' },
      { id: 'gu2_will', row: 3, x: 1470, y: 178, name: '2nd Great-Uncle', rel: '2nd Great-Uncle / Aunt', branch: 'maternal', up: 4, down: 1, named: false, note: 'Ancestor of William Duggan (2023)' },
      { id: 'gg_pgm', row: 3, x: 1690, y: 178, name: 'Daimsis Great-GP', rel: 'Paternal Great-Grandparents', branch: 'paternal', up: 3, down: 0, named: false, note: 'Parents of Mosca Daimsis' },
      { id: 'gu2_yara', row: 3, x: 1900, y: 178, name: '2nd Great-Uncle', rel: '2nd Great-Uncle / Aunt', branch: 'paternal', up: 4, down: 1, named: false, note: 'Ancestor of Yara Succar' },

      // Row +4
      { id: 'g2_mccabe', row: 4, x: 1185, y: 65, name: '2nd Great-GP (Maternal)', rel: 'Maternal 2nd Great-Grandparents', branch: 'maternal', up: 4, down: 0, named: false, note: 'Shared by Thomas McCabe & William Duggan in 2023 model' },
      { id: 'g2_pgm', row: 4, x: 1795, y: 65, name: '2nd Great-GP (Daimsis)', rel: 'Paternal 2nd Great-Grandparents', branch: 'paternal', up: 4, down: 0, named: false, note: 'Shared by Mosca Daimsis & Yara Succar' }
    ],
    edges: [
      ['you', 'mom'], ['you', 'dad'],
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
