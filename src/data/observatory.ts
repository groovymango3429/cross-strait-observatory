import datasets from './datasets.json';

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Monitor', href: '/monitor/' },
  { label: 'Lens', href: '/lens/' },
  { label: 'History', href: '/history/' },
  { label: 'Economics', href: '/economics/' },
  { label: 'Technology', href: '/technology/' },
  { label: 'Regional affairs', href: '/regional-affairs/' },
  { label: 'Mandarin', href: '/mandarin/' },
  { label: 'Research', href: '/research/' },
  { label: 'Sources', href: '/sources/' },
  { label: 'About', href: '/about/' },
];

export const timelineEvents = [
  {
    date: '1949-10-01',
    title: 'People’s Republic of China established',
    category: 'Cross-Strait relations',
    region: 'Mainland China',
    summary:
      'The People’s Republic of China was established on the mainland. The subsequent division across the Taiwan Strait shaped decades of separate political development.',
    source: 'https://www.britannica.com/place/China/The-Peoples-Republic-of-China',
  },
  {
    date: '1971-10-25',
    title: 'United Nations General Assembly Resolution 2758',
    category: 'Diplomatic developments',
    region: 'United Nations',
    summary:
      'The General Assembly adopted Resolution 2758, recognizing representatives of the People’s Republic of China as the only legitimate representatives of China to the United Nations.',
    source: 'https://www.un.org/en/about-us/un-charter/full-text',
  },
  {
    date: '1979-01-01',
    title: 'United States and People’s Republic of China establish diplomatic relations',
    category: 'U.S.–Taiwan relations',
    region: 'United States / Mainland China',
    summary:
      'The United States and the People’s Republic of China established diplomatic relations. The U.S. also stated its continuing interest in a peaceful resolution of cross-Strait differences.',
    source: 'https://history.state.gov/milestones/1977-1980/china-policy',
  },
  {
    date: '1987-11-02',
    title: 'Taiwan residents permitted to visit relatives on the mainland',
    category: 'Cross-Strait relations',
    region: 'Taiwan Strait',
    summary:
      'Taiwan began permitting residents to visit relatives on the mainland, opening a new period of civilian contact after decades of restrictions.',
    source: 'https://www.britannica.com/place/Taiwan/History',
  },
  {
    date: '1995-01-01',
    title: 'World Trade Organization established',
    category: 'Economic policy',
    region: 'Indo-Pacific',
    summary:
      'The WTO began operating, providing a rules-based framework for international trade that later included both Taiwan and mainland China.',
    source: 'https://www.wto.org/english/thewto_e/history_e/history_e.htm',
  },
  {
    date: '2002-01-01',
    title: 'Taiwan and mainland China join the WTO',
    category: 'Industrial development',
    region: 'Indo-Pacific',
    summary:
      'Taiwan joined the WTO as the Separate Customs Territory of Taiwan, Penghu, Kinmen and Matsu; the People’s Republic of China joined the same year.',
    source: 'https://www.wto.org/english/thewto_e/countries_e/chinese_taipei_e.htm',
  },
];

export const technologies = [
  {
    name: 'Semiconductor fabrication',
    category: 'Semiconductors',
    traditional: '半導體製造',
    simplified: '半导体制造',
    pinyin: 'bàndǎotǐ zhìzào',
    description:
      'The processes used to manufacture integrated circuits, from wafer preparation through lithography, etching, deposition, and testing.',
    institutions: ['Industrial Technology Research Institute'],
    country: 'Taiwan',
    tags: ['chips', 'manufacturing', 'electronics'],
    source: 'https://www.itri.org.tw/english/',
  },
  {
    name: 'Computer numerical control machine tools',
    category: 'Precision manufacturing',
    traditional: '電腦數值控制工具機',
    simplified: '电脑数值控制机床',
    pinyin: 'diànnǎo shùzhí kòngzhì gōngjùjī',
    description:
      'Programmable machine tools that use numerical instructions to perform repeatable cutting and forming operations.',
    institutions: ['Taiwan Association of Machinery Industry'],
    country: 'Taiwan',
    tags: ['machine tools', 'automation', 'manufacturing'],
    source: 'https://www.tami.org.tw/',
  },
  {
    name: 'Industrial robotics',
    category: 'Automation',
    traditional: '工業機器人',
    simplified: '工业机器人',
    pinyin: 'gōngyè jīqìrén',
    description:
      'Reprogrammable automated systems used to move materials, assemble components, and support inspection in industrial settings.',
    institutions: ['International Federation of Robotics'],
    country: 'International',
    tags: ['robotics', 'automation', 'manufacturing'],
    source: 'https://ifr.org/',
  },
  {
    name: 'Linear motion guides',
    category: 'Precision manufacturing',
    traditional: '線性滑軌',
    simplified: '线性滑轨',
    pinyin: 'xiànxìng huáguǐ',
    description:
      'Mechanical guideways that support controlled, low-friction linear movement in machine tools and automation equipment.',
    institutions: ['Taiwan Association of Machinery Industry'],
    country: 'Taiwan',
    tags: ['mechanical engineering', 'motion control'],
    source: 'https://www.tami.org.tw/',
  },
];

export const sourceComparisons = [
  {
    topic: 'Taiwan’s semiconductor industry',
    date: '2026-12-21',
    terminology: {
      english: 'semiconductor industry',
      traditional: '半導體產業',
      simplified: '半导体产业',
    },
    sources: [
      {
        region: 'Taiwan',
        publication: 'Ministry of Economic Affairs',
        publicationDate: null,
        language: 'English',
        summary:
          'Official industrial statistics and policy material describe the structure and development of Taiwan’s semiconductor sector.',
        url: 'https://www.moea.gov.tw/MNS/english/home/English.aspx',
        terminology: 'Semiconductor industry',
      },
      {
        region: 'International',
        publication: 'Semiconductor Industry Association',
        publicationDate: null,
        language: 'English',
        summary:
          'Industry material provides a global context for semiconductor sales, supply chains, and policy developments.',
        url: 'https://www.semiconductors.org/',
        terminology: 'Global semiconductor supply chain',
      },
    ],
    note: 'These sources have different mandates and geographic scopes; compare definitions and reporting periods before comparing figures.',
  },
  {
    topic: 'Cross-Strait trade',
    date: '2026-12-21',
    terminology: {
      english: 'cross-Strait trade',
      traditional: '兩岸貿易',
      simplified: '两岸贸易',
    },
    sources: [
      {
        region: 'Taiwan',
        publication: 'Directorate-General of Budget, Accounting and Statistics',
        publicationDate: null,
        language: 'English',
        summary:
          'Taiwan’s official statistical agency provides national economic statistics and methodology.',
        url: 'https://eng.dgbas.gov.tw/',
        terminology: 'External trade',
      },
      {
        region: 'International',
        publication: 'UN Comtrade',
        publicationDate: null,
        language: 'English',
        summary:
          'The UN trade database compiles reported merchandise trade statistics using standardized product classifications.',
        url: 'https://comtradeplus.un.org/',
        terminology: 'Merchandise trade',
      },
    ],
    note: 'Reporter coverage, partner attribution, product codes, and revisions can differ across statistical sources.',
  },
];

export const vocabulary = [
  {
    traditional: '供應鏈',
    simplified: '供应链',
    pinyin: 'gōngyìngliàn',
    english: 'supply chain',
    category: 'Economics',
    example: '全球供應鏈正在調整。',
    exampleEnglish: 'Global supply chains are adjusting.',
    source: 'Ministry of Education, Taiwan dictionary',
    verified: true,
  },
  {
    traditional: '半導體',
    simplified: '半导体',
    pinyin: 'bàndǎotǐ',
    english: 'semiconductor',
    category: 'Engineering',
    example: '半導體是許多電子產品的重要元件。',
    exampleEnglish: 'Semiconductors are important components in many electronic products.',
    source: 'Ministry of Education, Taiwan dictionary',
    verified: true,
  },
  {
    traditional: '貿易',
    simplified: '贸易',
    pinyin: 'màoyì',
    english: 'trade',
    category: 'Economics',
    example: '兩地之間的貿易往來密切。',
    exampleEnglish: 'Trade between the two places is close.',
    source: 'Ministry of Education, Taiwan dictionary',
    verified: true,
  },
  {
    traditional: '研究',
    simplified: '研究',
    pinyin: 'yánjiū',
    english: 'research; to study',
    category: 'Education',
    example: '這項研究分析產業發展。',
    exampleEnglish: 'This research analyzes industrial development.',
    source: 'Ministry of Education, Taiwan dictionary',
    verified: true,
  },
];

export { datasets };

