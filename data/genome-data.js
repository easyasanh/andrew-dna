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

// 2025 & 2023 Family Tree graphs structured from 23andMe JSON
// Living relatives (other than Andrew) are anonymized for public GitHub Pages hosting.
export const FAMILY_TREES = {
  '2025': {
    label: '2025 Computed Tree (v2.0.1)',
    computed: '2025-04-24',
    nodes: [
      { id: 'you', gen: 0, x: 430, y: 400, name: 'Andrew Hariz', rel: 'Self', branch: 'self', living: true, note: 'Anchor profile: 57.7% European, 42.3% WANA' },
      { id: 'mom', gen: 1, x: 245, y: 310, name: 'Mother (McCabe)', rel: 'Mother', branch: 'maternal', living: true, note: 'Maternal lineage · Haplogroup H · British & Irish strand' },
      { id: 'dad', gen: 1, x: 615, y: 310, name: 'Father (Hariz)', rel: 'Father', branch: 'paternal', living: true, note: 'Paternal lineage · Haplogroup J-L26 · Levantine & Med strand' },

      { id: 'mgm', gen: 2, x: 155, y: 215, name: 'Joan Reid', rel: 'Maternal Grandmother', branch: 'maternal', living: false, note: 'Deceased · Maternal grandmother (Reid line)' },
      { id: 'mgf', gen: 2, x: 335, y: 215, name: 'Thomas McCabe', rel: 'Maternal Grandfather', branch: 'maternal', living: false, note: 'Deceased · Maternal grandfather (McCabe line)' },
      { id: 'pgf', gen: 2, x: 525, y: 215, name: 'Fredy Hariz', rel: 'Paternal Grandfather', branch: 'paternal', living: false, note: 'Deceased · Paternal grandfather (Hariz line)' },
      { id: 'pgm', gen: 2, x: 705, y: 215, name: 'Paternal Grandmother', rel: 'Paternal Grandmother', branch: 'paternal', living: false, note: 'Unannotated in 23andMe JSON · Connects to 2 DNA match branches' },

      { id: 'gg1', gen: 3, x: 155, y: 125, name: 'Reid Great-GP', rel: 'Maternal Great-Grandparents', branch: 'maternal', living: false, note: 'Ancestral couple linking 3 maternal DNA cousin matches' },
      { id: 'gg2', gen: 3, x: 335, y: 125, name: 'McCabe Great-GP', rel: 'Maternal Great-Grandparents', branch: 'maternal', living: false, note: 'Inferred ancestral couple (Gen 3)' },
      { id: 'gg3', gen: 3, x: 525, y: 125, name: 'Hariz Great-GP', rel: 'Paternal Great-Grandparents', branch: 'paternal', living: false, note: 'Links 1st cousin once removed & 2nd great-grandparent matches' },
      { id: 'gg4', gen: 3, x: 705, y: 125, name: 'Paternal Great-GP', rel: 'Paternal Great-Grandparents', branch: 'paternal', living: false, note: 'Links 2 paternal half-cousin branches' },

      // Anonymized DNA-matched cousins (2025 tree)
      { id: 'm1', gen: 4, x: 65, y: 45, name: 'Match M1', rel: 'Half 1st Cousin', branch: 'maternal', living: true, note: '2 steps up, 2 steps down via Joan Reid' },
      { id: 'm2', gen: 4, x: 185, y: 45, name: 'Matches M2–M3', rel: '1st Cousin 1R & 2nd Cousin', branch: 'maternal', living: true, note: 'Parent-child DNA match pair via Reid great-grandparents' },
      { id: 'm3', gen: 4, x: 315, y: 45, name: 'Match M4', rel: '2nd Cousin', branch: 'maternal', living: true, note: '3 steps up, 3 steps down via Reid great-grandparents' },
      { id: 'p1', gen: 4, x: 450, y: 45, name: 'Match P1', rel: '1st Cousin 1R', branch: 'paternal', living: true, note: '3 steps up, 2 steps down via Hariz great-grandparents' },
      { id: 'p2', gen: 4, x: 585, y: 45, name: 'Matches P2–P3', rel: 'Half 2nd Cousins 1R', branch: 'paternal', living: true, note: '4 steps up, 3 steps down via Hariz 2nd great-grandparent' },
      { id: 'p3', gen: 4, x: 725, y: 45, name: 'Match P4', rel: 'Half 1st Cousin 1R', branch: 'paternal', living: true, note: '3 steps up, 2 steps down via paternal great-grandparent' },
      { id: 'p4', gen: 4, x: 855, y: 45, name: 'Match P5', rel: 'Half 2nd Cousin 1R', branch: 'paternal', living: true, note: '4 steps up, 3 steps down via paternal 2nd great-grandparent' }
    ],
    edges: [
      ['you', 'mom'], ['you', 'dad'],
      ['mom', 'mgm'], ['mom', 'mgf'],
      ['dad', 'pgf'], ['dad', 'pgm'],
      ['mgm', 'gg1'], ['mgf', 'gg2'],
      ['pgf', 'gg3'], ['pgm', 'gg4'],
      ['mgm', 'm1'], ['gg1', 'm2'], ['gg1', 'm3'],
      ['gg3', 'p1'], ['gg3', 'p2'], ['gg4', 'p3'], ['gg4', 'p4']
    ]
  },
  '2023': {
    label: '2023 Computed Tree (v1.7.3)',
    computed: '2023-09-27',
    nodes: [
      { id: 'you', gen: 0, x: 430, y: 400, name: 'Andrew Hariz', rel: 'Self', branch: 'self', living: true, note: '2023 tree snapshot (v1.7.3)' },
      { id: 'mom', gen: 1, x: 245, y: 310, name: 'Parent A (Maternal)', rel: 'Parent', branch: 'maternal', living: true, note: 'Unannotated in 2023 snapshot' },
      { id: 'dad', gen: 1, x: 615, y: 310, name: 'Parent B (Paternal)', rel: 'Parent', branch: 'paternal', living: true, note: 'Unannotated in 2023 snapshot' },
      { id: 'mgm', gen: 2, x: 155, y: 215, name: 'Grandparent A1', rel: 'Grandparent', branch: 'maternal', living: false, note: 'Maternal branch' },
      { id: 'mgf', gen: 2, x: 335, y: 215, name: 'Grandparent A2', rel: 'Grandparent', branch: 'maternal', living: false, note: 'Maternal branch' },
      { id: 'pgf', gen: 2, x: 525, y: 215, name: 'Grandparent B1', rel: 'Grandparent', branch: 'paternal', living: false, note: 'Paternal branch' },
      { id: 'pgm', gen: 2, x: 705, y: 215, name: 'Grandparent B2', rel: 'Grandparent', branch: 'paternal', living: false, note: 'Paternal branch' },
      { id: 'gg1', gen: 3, x: 155, y: 125, name: 'Great-Grandparents', rel: 'Gen 3 Ancestors', branch: 'maternal', living: false, note: 'Shared by 4 cousin matches in 2023' },
      { id: 'gg2', gen: 3, x: 335, y: 125, name: 'Great-Grandparents', rel: 'Gen 3 Ancestors', branch: 'maternal', living: false, note: 'Linked to Match M5 in 2023 model' },
      { id: 'gg3', gen: 3, x: 525, y: 125, name: 'Great-Grandparents', rel: 'Gen 3 Ancestors', branch: 'paternal', living: false, note: 'Linked to Match P1' },
      { id: 'gg4', gen: 3, x: 705, y: 125, name: 'Great-Grandparents', rel: 'Gen 3 Ancestors', branch: 'paternal', living: false, note: 'Linked to Match P2 (3rd Cousin)' },
      { id: 'm1', gen: 4, x: 80, y: 45, name: 'Match M1', rel: '2nd Cousin (2023 est.)', branch: 'maternal', living: true, note: 'Re-placed as Half 1st Cousin in 2025 v2.0.1' },
      { id: 'm2', gen: 4, x: 195, y: 45, name: 'Matches M2–M3', rel: '1st Cousin 1R & 2nd Cousin', branch: 'maternal', living: true, note: 'Consistent across 2023 and 2025' },
      { id: 'm3', gen: 4, x: 310, y: 45, name: 'Match M4', rel: '2nd Cousin', branch: 'maternal', living: true, note: 'Consistent across 2023 and 2025' },
      { id: 'm4', gen: 4, x: 425, y: 45, name: 'Match M5', rel: '2nd Cousin 1R (2023 est.)', branch: 'maternal', living: true, note: 'Re-placed to paternal branch in 2025 v2.0.1' },
      { id: 'p1', gen: 4, x: 560, y: 45, name: 'Match P1', rel: '1st Cousin 1R', branch: 'paternal', living: true, note: 'Consistent across 2023 and 2025' },
      { id: 'p2', gen: 4, x: 705, y: 45, name: 'Match P2', rel: '3rd Cousin', branch: 'paternal', living: true, note: '4 steps up, 4 steps down · Present in 2023 snapshot' }
    ],
    edges: [
      ['you', 'mom'], ['you', 'dad'],
      ['mom', 'mgm'], ['mom', 'mgf'],
      ['dad', 'pgf'], ['dad', 'pgm'],
      ['mgm', 'gg1'], ['mgf', 'gg2'],
      ['pgf', 'gg3'], ['pgm', 'gg4'],
      ['gg1', 'm1'], ['gg1', 'm2'], ['gg1', 'm3'], ['gg2', 'm4'],
      ['gg3', 'p1'], ['gg4', 'p2']
    ]
  }
};
