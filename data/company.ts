// Public legal/entity details. Keep this in sync with GST/MCA records — the
// Anthropic CPN application must match these values exactly.
// Do NOT add bank, PAN, or TAN details here: this file is rendered publicly.
export const COMPANY = {
  brand: 'Basic Tech',
  legalName: 'AXOLOTL EMPRISE LLP',
  constitution: 'Limited Liability Partnership',
  llpin: 'ACD-9809',
  gstin: '05ACDFA8810F1ZR',
  udyam: 'UDYAM-UK-05-0146165',
  incorporated: '2023-11-19',
  registrar: 'Registrar of Companies, Central Registration Centre, Ministry of Corporate Affairs, Government of India',
  sisterBrand: { name: 'Axocom', focus: 'media', url: 'https://www.axocom.in' },
  website: 'https://www.basictech.in',
  email: 'info@basictech.in',
  phone: '+91 70174 51797',
  phoneHref: 'tel:+917017451797',
  addressLines: [
    '121, Indra Nagar Colony, Indra Nagar',
    'Dehradun, Uttarakhand – 248001',
    'India',
  ],
  addressSingleLine: '121, Indra Nagar Colony, Indra Nagar, Dehradun, Uttarakhand – 248001, India',
  contactPerson: {
    name: 'Pranav Pandey',
    designation: 'Designated Partner',
    email: 'pranav.pandey@basictech.in',
    phone: '+91 70174 51797',
  },
  partners: ['Pranav Pandey', 'Kamakshi Pant'],
} as const;
