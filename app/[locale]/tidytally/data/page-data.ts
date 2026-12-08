export interface NavItem {
  href: string;
  labelKey: string;
}

export const navItems: NavItem[] = [
  { href: '#workspace', labelKey: 'demo' },
  { href: '#formats', labelKey: 'formats' },
  { href: '#features', labelKey: 'features' },
  { href: '#privacy', labelKey: 'privacy' },
  { href: '#pricing', labelKey: 'pricing' },
  { href: '#faq', labelKey: 'faq' },
];

export type PresetKey = 'tax' | 'eu' | 'cn';

export interface DemoInvoiceRow {
  id: string;
  originalName: string;
  companionBadge?: string;
  date: string;
  vendor: string;
  amount: string;
  tax: string;
  currency: 'USD' | 'EUR' | 'CNY';
  category: string;
  categoryZh: string;
  invoiceNo: string;
  statusType: 'pdf' | 'zugferd' | 'ofd' | 'duplicate' | 'ocr';
  checkedByDefault: boolean;
  parseTime: string;
  sellerDetail: string;
  buyerDetail: string;
  isStructured: boolean;
}

export const demoInvoiceRows: DemoInvoiceRow[] = [
  {
    id: 'aws',
    originalName: 'invoice-8821.pdf',
    date: '2026-11-20',
    vendor: 'AWS Cloud',
    amount: '$42.50',
    tax: '$0.00',
    currency: 'USD',
    category: 'Software',
    categoryZh: '软件服务',
    invoiceNo: 'INV-2026-8821',
    statusType: 'pdf',
    checkedByDefault: true,
    parseTime: 'PDFKit · 12 ms',
    sellerDetail: 'Amazon Web Services, Inc., Seattle',
    buyerDetail: 'Studio Alex LLC',
    isStructured: false,
  },
  {
    id: 'db',
    originalName: 'RE_2026_0091.pdf',
    companionBadge: '+XML',
    date: '2026-11-19',
    vendor: 'Deutsche Bahn',
    amount: '€89.00',
    tax: '€14.21',
    currency: 'EUR',
    category: 'Travel',
    categoryZh: '差旅交通',
    invoiceNo: 'RE-2026-0091',
    statusType: 'zugferd',
    checkedByDefault: true,
    parseTime: 'EN 16931 XML · 4 ms',
    sellerDetail: 'DB Fernverkehr AG, Frankfurt am Main',
    buyerDetail: 'Studio Alex GmbH, Berlin',
    isStructured: true,
  },
  {
    id: 'starbucks',
    originalName: 'dzfp_243199.ofd',
    date: '2026-11-12',
    vendor: '星巴克',
    amount: '¥128.00',
    tax: '¥7.25',
    currency: 'CNY',
    category: 'Meals',
    categoryZh: '餐饮招待',
    invoiceNo: '243120000019882',
    statusType: 'ofd',
    checkedByDefault: true,
    parseTime: 'OFD Direct · 6 ms',
    sellerDetail: '上海星巴克咖啡经营有限公司',
    buyerDetail: '极简工坊科技有限公司',
    isStructured: true,
  },
  {
    id: 'uber',
    originalName: 'IMG_4021.jpg',
    date: '2026-11-18',
    vendor: 'Uber Trip',
    amount: '$18.40',
    tax: '$1.32',
    currency: 'USD',
    category: 'Transport',
    categoryZh: '交通出行',
    invoiceNo: 'UB-88412',
    statusType: 'duplicate',
    checkedByDefault: false,
    parseTime: 'SHA-256 Match · 3 ms',
    sellerDetail: 'Uber Technologies, Inc.',
    buyerDetail: 'Alex Chen',
    isStructured: false,
  },
  {
    id: 'atelier',
    originalName: 'scan_004.pdf',
    date: '2026-11-15',
    vendor: 'Atelier Nord',
    amount: '€240.00',
    tax: '€40.00',
    currency: 'EUR',
    category: 'Design',
    categoryZh: '设计外包',
    invoiceNo: 'FA-2026-114',
    statusType: 'ocr',
    checkedByDefault: true,
    parseTime: 'Apple Vision OCR · 0.6 s',
    sellerDetail: 'Atelier Nord SAS, Paris',
    buyerDetail: 'Studio Alex GmbH',
    isStructured: false,
  },
];

export const presetTokens: Record<PresetKey, string[]> = {
  tax: ['YYYY-MM-DD', 'Vendor', 'Amount'],
  eu: ['YYYY-MM-DD', 'Invoice#', 'Vendor', 'Amount'],
  cn: ['YYYY-MM-DD', 'Category', 'Amount', 'Vendor'],
};

export function formatDemoFilename(
  row: DemoInvoiceRow,
  preset: PresetKey,
): string {
  const ext = row.originalName.slice(row.originalName.lastIndexOf('.'));
  const cleanVendor = row.vendor.replace(/\s+/g, '_');
  if (preset === 'eu') {
    return `${row.date}_${row.invoiceNo}_${cleanVendor}_${row.amount}${ext}`;
  }
  if (preset === 'cn') {
    return `${row.date}_${row.categoryZh}_${row.amount}_${cleanVendor}${ext}`;
  }
  return `${row.date}_${cleanVendor}_${row.amount}${ext}`;
}
