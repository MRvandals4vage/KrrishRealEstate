import { Property } from './types';

export const PROPERTIES: Property[] = [
  {
    id: 'skyline-heights',
    name: 'Skyline Heights',
    price: 4200000,
    category: 'Residential',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvQNYtWSJwJks7MABBSB0VQ5god3WsvGMK9qQ4GTGZnRdgAwPwyhZ_sQfrOEoK1OqH4G6G7EEvsJ011T6xLLGUem2ygu1MCOV9u3fGKUwsKI0EBH9C9CrLJ-xmj7G730TIgn_ku2Ig4lsoLuEs0qCnDfmTDJdIMQG_QKIXoAXuY2v6_qkRJ9Vo7y4AMiOU4BsbJVeCAAV4g1aqA256GmT2zOxIg-MjpnG_J4YRccHXvK0M23SOunJDQN0KTDRVWZFPOTDd3DvKkBv-',
    description: 'A luxurious penthouse interior with floor-to-ceiling windows overlooking the illuminated Dubai Fountain and Downtown skyline at night. The interior is styled with bespoke Italian furniture, dark wood accents, and warm, indirect luxury lighting. Perfect for high-net-worth investors seeking uncompromised views of the world\'s tallest skyscraper.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBvQNYtWSJwJks7MABBSB0VQ5god3WsvGMK9qQ4GTGZnRdgAwPwyhZ_sQfrOEoK1OqH4G6G7EEvsJ011T6xLLGUem2ygu1MCOV9u3fGKUwsKI0EBH9C9CrLJ-xmj7G730TIgn_ku2Ig4lsoLuEs0qCnDfmTDJdIMQG_QKIXoAXuY2v6_qkRJ9Vo7y4AMiOU4BsbJVeCAAV4g1aqA256GmT2zOxIg-MjpnG_J4YRccHXvK0M23SOunJDQN0KTDRVWZFPOTDd3DvKkBv-',
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80'
    ],
    specs: {
      beds: 4,
      baths: 5,
      area: '5.2k sqft',
      status: 'Ready to Move'
    },
    features: [
      'Private Infinity Jacuzzi',
      '24/7 Elite Concierge Service',
      'Automated Bio-Climate Control',
      'Bespoke Italian Kitchenry',
      'Private elevator entry',
      'Triple subterranean parking'
    ],
    roi: {
      rentalYield: 7.2,
      appreciationRate: 8.5
    }
  },
  {
    id: 'azure-villa',
    name: 'Azure Villa',
    price: 8500000,
    category: 'Beachfront',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCwNytbabd3rdEqUnuAPsurmw1aLTMK3tDxX-h_vWkFN9JgGxkbx-pqc0yIdZYPQXboeAccSJ7wwSFCZ-MYQUPl6BYUncTid96H79HEepNFNZt0D18TecFI129QMkfA3z2e6c8C-7YXs-X1qipu7fFl-MQplR2Co3w0vIptGemkGYEb0uGu8iM_3hnMtVHHTf-6RXcxnAdVXUAVIZQon2E70YyITqJg_eV-BhJBaNTDiY-Azr_jk0cztpVKSo2-4XGQj25FyhyZ4qxN',
    description: 'An exquisite beachfront masterpiece on Palm Jumeirah. The architectural blueprint features modern fluid concrete curves, extensive dynamic glass panels that seamlessly merge indoor grandeur with pristine outdoor vistas, and an infinity-edge pool floating above the turquoise Gulf waters.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCwNytbabd3rdEqUnuAPsurmw1aLTMK3tDxX-h_vWkFN9JgGxkbx-pqc0yIdZYPQXboeAccSJ7wwSFCZ-MYQUPl6BYUncTid96H79HEepNFNZt0D18TecFI129QMkfA3z2e6c8C-7YXs-X1qipu7fFl-MQplR2Co3w0vIptGemkGYEb0uGu8iM_3hnMtVHHTf-6RXcxnAdVXUAVIZQon2E70YyITqJg_eV-BhJBaNTDiY-Azr_jk0cztpVKSo2-4XGQj25FyhyZ4qxN',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    ],
    specs: {
      beds: 6,
      baths: 7,
      area: '12k sqft',
      status: 'Completed'
    },
    features: [
      'Private Sandy Beach Access',
      '10-Meter Glass Bottom Pool',
      'Private Yacht Mooring Deck',
      'Executive Wine Celler',
      'State-of-the-Art Private Cinema',
      'Detached Staff Quarters'
    ],
    roi: {
      rentalYield: 6.8,
      appreciationRate: 11.2
    }
  },
  {
    id: 'iconic-plaza',
    name: 'Iconic Plaza',
    price: 2800000,
    category: 'Mixed-Use',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBAxi8K-whlCjHn1dJ4UjL-jI1bqNz-QZG07KQ5xePoDuRVY42_k5QmaeDjHZktaoXyBDmhTWbsUBxkZ2rjTPzUJ-MNOLhrEdjt1MeEPHikJp-hALR0xVhSCq0I5oGuhOyv8VOcu6OsE23mhcmtkGAmttGJI9l-lhHIbPe2kIoQEga6L47IbcopcIacpdZV4OBPTFPJ7OM_I2lZWO5R92Wp1ShYfAQdAUemVQPl8MvWZUwsgGmpCDXVgWaJch5UAJWlj2sIftjckHFJ',
    description: 'A soaring mixed-use tower in the DIFC financial district. Merging prestigious commercial spaces and high-end executive residences, featuring a futuristic geometric glass envelope accented by lush hanging vertical gardens and breathtaking panoramic blue-hour vistas.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBAxi8K-whlCjHn1dJ4UjL-jI1bqNz-QZG07KQ5xePoDuRVY42_k5QmaeDjHZktaoXyBDmhTWbsUBxkZ2rjTPzUJ-MNOLhrEdjt1MeEPHikJp-hALR0xVhSCq0I5oGuhOyv8VOcu6OsE23mhcmtkGAmttGJI9l-lhHIbPe2kIoQEga6L47IbcopcIacpdZV4OBPTFPJ7OM_I2lZWO5R92Wp1ShYfAQdAUemVQPl8MvWZUwsgGmpCDXVgWaJch5UAJWlj2sIftjckHFJ',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=1200&q=80'
    ],
    specs: {
      units: 120,
      type: 'Mixed Use',
      area: '8.4k avg sqft',
      status: 'In Dev'
    },
    features: [
      'DIFC VIP Access Fast-track',
      'Shared Executive Boardrooms',
      'Root-top Heliport & Sky Lounge',
      'Tier-IV Datacenter Link',
      'Wellness Center & Spa Access',
      'Gold-tier LEED Certified architecture'
    ],
    roi: {
      rentalYield: 8.1,
      appreciationRate: 9.3
    }
  }
];

export const SERVICE_HIGHLIGHTS = [
  {
    icon: 'domain',
    title: 'Property Acquisition',
    description: 'Navigating the complex landscape of high-value real estate with a focus on off-market opportunities and seamless transactions.'
  },
  {
    icon: 'account_balance',
    title: 'Strategic Investment',
    description: 'Tailored portfolio growth strategies for institutional and private investors, focusing on yield optimization and market trends.'
  },
  {
    icon: 'monitoring',
    title: 'Asset Management',
    description: 'Comprehensive stewardship of premium assets, ensuring maximum capital appreciation and impeccable operational standards.'
  }
];
