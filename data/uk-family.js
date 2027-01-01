import { people, records } from './archive.js?v=29';

const catalogue = Object.fromEntries(records.map((record) => [record.id, record]));
const archive = (id) => {
  const { source, event, ref, url, names } = catalogue[id];
  return { title: event, ref: source + ' · ' + ref, url, note: names };
};
const scotland = (title, ref, id, note) => ({
  title, ref: 'Scotland’s People · OPR ' + ref,
  url: 'https://www.scotlandspeople.gov.uk/record-results/' + id, note,
});
const marriage = scotland('Traquair banns and marriage index', '771 10/232 · frame 258',
  '2959503286b37e06556bd7', 'John Johnston and Isobel Laing, 14 June 1766. The original page has yet to be read.');
const marriageFilm = {
  title: 'FamilySearch Traquair parish register film',
  ref: 'Film 1067922, items 5–6 · DGS 7909079',
  url: 'https://www.familysearch.org/en/search/catalog/koha:237316',
  note: 'FamilySearch lists free viewing at a FamilySearch Center or affiliate library. The original was unavailable from home.',
};

export const ukPlaces = {
  Traquair: [-3.06, 55.60],
  Melrose: [-2.72, 55.60],
  Stow: [-2.86, 55.69],
  Westerkirk: [-3.07, 55.22],
  Glasgow: [-4.25, 55.86],
  Bedfield: [1.24, 52.24],
  Burgate: [1.03, 52.33],
  Stanwick: [-0.57, 52.33],
  Clerkenwell: [-0.105, 51.524],
  Holborn: [-0.12, 51.518],
  Girvan: [-4.86, 55.24],
  Spitalfields: [-0.075, 51.520],
  Poplar: [-0.017, 51.509],
  'Bethnal Green': [-0.055, 51.528],
  Dunmow: [0.36, 51.87],
};

const pin = (id, place, date, branch, kind, note, evidence, displayName) => ({
  id, name: displayName ?? people[id].name, place, date, branch, kind, note, evidence,
});

export const ukPeople = [
  pin('walter-1694', 'Westerkirk', '27 Nov 1694', 'Johnston / Laing', 'Indexed birth or baptism',
    'The index names John Laing. The link to Isobel Laing’s family is open.',
    [scotland('Westerkirk birth and baptism index', '854 10/5', '10185330296b37da8c8278e', 'Walter Laing, with John Laing named in the parent field.'), archive('laing-walter')], 'Walter Laing'),
  pin('john_j', 'Traquair', '27 Apr 1739', 'Johnston / Laing', 'Baptism candidate',
    'The date and parish fit the 1766 groom, but his identity remains open.',
    [scotland('Traquair birth and baptism index', '771 10/30', '18632474396b37e0c2586c4', 'John Johnston, with James Johnston in the parent field.'), marriage]),
  pin('isobel', 'Traquair', '14 Jun 1766', 'Johnston / Laing', 'Marriage location',
    'Isobel’s birthplace remains open. The 1767 contract inventory names William Laing of Meikledale as her father and John Johnston as tenant in Old Melrose.',
    [marriage, marriageFilm, archive('laing-contract')]),
  pin('james-1767', 'Traquair', '6 Sep 1767', 'Johnston / Laing', 'Baptism candidate',
    'The index names John Johnston. The identity of the mother and the link to the Melrose and Stow children remain open.',
    [scotland('Traquair birth and baptism index', '771 10/43', '6889661946b37e0a1812c3', 'James Johnston, with John Johnston in the parent field.'), marriage], 'James Johnston'),
  pin('margaret-1768', 'Traquair', '26 Jul 1768', 'Johnston / Laing', 'Baptism candidate',
    'The index names John Johnston. The identity of the mother and the link to the Melrose and Stow children remain open.',
    [scotland('Traquair birth and baptism index', '771 10/43', '6889661946b37e0a1812c3', 'Margaret Johnston, with John Johnston in the parent field.'), marriage], 'Margaret Johnston'),
  pin('william-1770', 'Melrose', '22 Mar 1770', 'Johnston / Laing', 'Indexed birth or baptism',
    'The index names John Johnston and Isabel Laing.',
    [scotland('Melrose birth and baptism index', '799 30/83 · frame 605', '6889661946b37e0a1812c3', 'William Johnston, son of John Johnston and Isabel Laing.')], 'William Johnston'),
  pin('laing', 'Stow', '2 Apr 1773', 'Johnston / Laing', 'Indexed birth or baptism',
    'The index names John Johnston and Isable Laing.',
    [scotland('Stow birth and baptism index', '699 20/104 · frame 1000', '20639067166b37daca18d67', 'Laing Johnston, son of John Johnston and Isable Laing.')]),
  pin('glasgow-1818', 'Glasgow', '23 Apr 1818', 'Johnston / Laing', 'Burial candidate',
    'A same-name burial aged 45. The parents and birthplace are absent from the index. The family archive gives a different lifespan for its Laing Johnston.',
    [scotland('Glasgow death and burial index', '644/1 610/194', '10123505146b37db7fd781f', 'Laing Johnston, aged 45.'), archive('johnston')], 'Laing Johnston (Glasgow candidate)'),
  pin('johnston', 'Stow', '1804', 'Johnston / Laing', 'Birthplace in family archive',
    'The archive places John “James” Johnston’s birth in Stow and records him as a compositor at The Times. The parent link uses family research.',
    [archive('johnston'), archive('johnson')]),
  pin('triches', 'Burgate', '11 Dec 1764', 'Read / Reid', 'Reported baptism',
    'The baptism is reported in the family notes. The parent identification remains open.', [archive('riches')]),
  pin('brother', 'Bedfield', '24 Jun 1798', 'Read / Reid', 'Baptism', 'The archive names James Read and Mary Ellet as his parents.', [archive('read')]),
  pin('george', 'Bedfield', '30 Mar 1800', 'Read / Reid', 'Baptism', 'The archive names James Read and Mary Ellet as his parents.', [archive('read')]),
  pin('jreid', 'Bedfield', '6 Jul 1829', 'Read / Reid', 'Birthplace in family archive', 'The family archive places James Reid in Bedfield.', [archive('wright')]),
  pin('g2_frederick_reid', 'Spitalfields', '1857', 'Read / Reid', 'Birthplace in family archive', 'The archive records Spitalfields as Frederick’s birthplace.', [archive('black-marriage'), archive('wright')]),
  pin('g2_margaret_black', 'Girvan', '29 Jan 1866', 'Black / Reid', 'Birth', 'The archive gives Margaret Black’s birth in Girvan.', [archive('girvan'), archive('black-marriage')]),
  pin('gu_ada_reid', 'Bethnal Green', '8 May 1919', 'Read / Reid', 'Birthplace in family archive', 'The archive names Charles William Reid and Ada Ellis as her parents.', [archive('ada')]),
  pin('marchant', 'Stanwick', '17 Mar 1815', 'Marchant / Poole', 'Baptism', 'Mary Marchant was baptised in Stanwick.', [archive('stanwick')]),
  pin('ebenezer', 'Clerkenwell', '19 May 1850', 'Marchant / Poole', 'Baptism', 'The archive names William Poole and Mary Marchant as his parents.', [archive('stanwick')]),
  pin('wdewell', 'Clerkenwell', '17 Mar 1756', 'Dewell / Bull', 'Birthplace in family archive', 'Birth date and locality come from the family archive.', [archive('dewell')]),
  pin('lytham', 'Holborn', '3 Sep 1759', 'Dewell / Bull', 'Birthplace in family archive', 'Birth date and locality come from the family archive.', [archive('dewell')]),
  pin('gg_louisa_poole', 'Poplar', '1897', 'Reid / Poole', 'Birthplace in family archive', 'The archive gives Poplar and records a separate Hackney registration. The exact date is under review.', [archive('louisa-birth')]),
  pin('mgm', 'Dunmow', '30 Sep 1936', 'Reid / Poole', 'Birth registration', 'The registration points to the Dunmow district.', [archive('joan')]),
];

export const ukRoutes = [
  ['james-1767', 'margaret-1768', 'siblings', 'Both entries name John Johnston in Traquair. A shared father and mother still need to be verified.', true],
  ['margaret-1768', 'william-1770', 'siblings', 'The father’s name matches. Only the Melrose index names the mother.', true],
  ['william-1770', 'laing', 'siblings', 'The two index entries name John Johnston and Isabel or Isable Laing. They are the successive children identified by both parents in these records.'],
  ['brother', 'george', 'siblings', 'James and George Read were baptised in Bedfield in 1798 and 1800. The arc shows order within the same parish.'],
  ['john_j', 'william-1770', 'descent', 'The proposed 1739 baptism of the father is still unverified.', true],
  ['john_j', 'laing', 'descent', 'The proposed 1739 baptism of the father is still unverified.', true],
  ['laing', 'johnston', 'descent', 'The family archive places father and son in Stow. The parent link is based on family research.', true],
  ['george', 'jreid', 'descent', 'The family archive identifies George Read as James Reid’s father.', true],
  ['jreid', 'g2_frederick_reid', 'descent', 'The family archive identifies James Reid as Frederick’s father.', true],
  ['marchant', 'ebenezer', 'descent', 'The cited records place Mary’s baptism in Stanwick and her son’s baptism in Clerkenwell.'],
  ['gg_louisa_poole', 'mgm', 'descent', 'The archive identifies Louisa Poole as Joan Reid’s mother.'],
];
